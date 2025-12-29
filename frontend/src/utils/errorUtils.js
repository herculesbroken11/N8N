export function getErrorMessage(error) {
  if (!error) return 'ERROR'

  const errorMessages = {
    'NotAllowedError': 'PERMISSION DENIED',
    'NotFoundError': 'MICROPHONE NOT FOUND',
    'NotReadableError': 'MICROPHONE ERROR',
    'AbortError': 'MICROPHONE ERROR',
    'NotSupportedError': 'MICROPHONE ERROR',
    'OverconstrainedError': 'MICROPHONE ERROR',
    'SecurityError': 'PERMISSION DENIED',
    'TypeError': 'MICROPHONE ERROR',
    'network_error': 'NO CONNECTION',
    'connection_error': 'CONNECTION ERROR',
    'connection_lost': 'CONNECTION LOST',
    'microphone_error': 'MICROPHONE ERROR',
    'permission_denied': 'PERMISSION DENIED',
  }

  if (error.name && errorMessages[error.name]) {
    return errorMessages[error.name]
  }

  if (error.type && errorMessages[error.type]) {
    return errorMessages[error.type]
  }

  if (error.message) {
    const lowerMessage = error.message.toLowerCase()
    if (lowerMessage.includes('permission')) return 'PERMISSION DENIED'
    if (lowerMessage.includes('microphone')) return 'MICROPHONE ERROR'
    if (lowerMessage.includes('connection') || lowerMessage.includes('network')) return 'NO CONNECTION'
  }

  return 'ERROR'
}

export async function validateBeforeStart() {
  // Check 1: Internet connection
  if (!navigator.onLine) {
    return { valid: false, message: 'NO CONNECTION' }
  }

  // Check 2: Microphone permission
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    stream.getTracks().forEach(track => track.stop())
    return { valid: true, message: null }
  } catch (error) {
    return { valid: false, message: getErrorMessage(error) }
  }
}

