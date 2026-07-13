export const asText = (value, fallback = '') => {
  if (value == null || value === undefined) return fallback

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }

  if (Array.isArray(value)) {
    return value.map((item) => asText(item, '')).filter(Boolean).join(', ')
  }

  if (typeof value === 'object') {
    // Handle specific objects like year { ec, gc }
    if (value.ec && value.gc) {
      return `EC ${value.ec} / GC ${value.gc}`
    }
    if (value.ec) return `EC ${value.ec}`
    if (value.gc) return `GC ${value.gc}`
    
    try {
      const stringValue = value.toString?.()
      if (stringValue && stringValue !== '[object Object]') return stringValue
      return JSON.stringify(value)
    } catch (error) {
      return fallback
    }
  }

  return String(value)
}

