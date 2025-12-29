import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// API Key stored server-side only
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

// Optional proxy configuration (e.g., http://proxy.example.com:8080)
const PROXY_URL = process.env.PROXY_URL || null;

// CORS configuration - allow all origins for development
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Root endpoint for testing
app.get('/', (req, res) => {
  res.json({ 
    message: 'SOFIA Proxy Server',
    endpoints: {
      health: '/api/health',
      signedUrl: 'POST /api/elevenlabs/signed-url'
    }
  });
});

/**
 * Get signed URL for ElevenLabs Conversational AI
 * This endpoint generates a temporary signed URL that the client can use
 * without exposing the API key
 * 
 * @param {string} customerId - Customer identifier for N8N routing
 */
app.post('/api/elevenlabs/signed-url', async (req, res) => {
  const { agentId, customerId } = req.body;

  console.log('Received request:', { agentId, customerId });

  if (!agentId) {
    return res.status(400).json({ error: 'agentId is required' });
  }

  if (!ELEVENLABS_API_KEY) {
    console.error('API key not configured');
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    const url = `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${agentId}`;
    console.log('Requesting signed URL from ElevenLabs:', url);
    if (PROXY_URL) {
      console.log('Using proxy:', PROXY_URL);
    }
    
    // Configure axios with optional proxy
    const axiosConfig = {
      method: 'GET',
      url: url,
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json',
        'Accept-Language': 'en-US,en;q=0.9',
        'Origin': 'https://elevenlabs.io',
        'Referer': 'https://elevenlabs.io/',
      },
      timeout: 30000, // 30 second timeout
    };

    // Add proxy if configured
    if (PROXY_URL) {
      axiosConfig.httpsAgent = new HttpsProxyAgent(PROXY_URL);
      axiosConfig.httpAgent = new HttpsProxyAgent(PROXY_URL);
    }

    const response = await axios(axiosConfig);
    console.log('ElevenLabs response status:', response.status);
    console.log('ElevenLabs response data:', JSON.stringify(response.data).substring(0, 200));

    // Check response structure - it might be signed_url or signedUrl
    const signedUrl = response.data.signed_url || response.data.signedUrl || response.data.url;
    
    if (!signedUrl) {
      console.error('No signed URL in response:', response.data);
      return res.status(500).json({ 
        error: 'Invalid response from ElevenLabs',
        details: 'Signed URL not found in response'
      });
    }

    // Return signed URL along with customerId for tracking
    res.json({
      signedUrl: signedUrl,
      customerId: customerId || 'default',
      expiresAt: Date.now() + 60000, // URL typically valid for ~1 minute
    });
    console.log('Successfully obtained signed URL');
    
  } catch (error) {
    console.error('Error getting signed URL:', error.message);
    
    // Check if it's a Cloudflare challenge
    if (error.response) {
      const errorText = error.response.data?.toString() || '';
      
      if (errorText.includes('Just a moment') || errorText.includes('challenge-platform')) {
        console.error('Cloudflare is blocking the request');
        return res.status(403).json({ 
          error: 'Cloudflare challenge detected - API request blocked',
          message: 'The request is being blocked by Cloudflare. Try using a proxy by setting PROXY_URL in .env file.',
          status: 403
        });
      }
      
      return res.status(error.response.status).json({ 
        error: 'Failed to get signed URL from ElevenLabs',
        details: error.response.data,
        status: error.response.status
      });
    }
    
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});

