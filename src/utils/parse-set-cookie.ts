export type ParsedCookie = {
  name: string
  value: string
  httpOnly?: boolean
  secure?: boolean
  path?: string
  domain?: string
  sameSite?: 'lax' | 'strict' | 'none'
  maxAge?: number
  expires?: Date
}

export function parseSetCookie(header: string): ParsedCookie {
  const [nameValue, ...attrs] = header.split(';').map(p => p.trim())
  const eqIdx = nameValue.indexOf('=')

  const rawValue = nameValue.slice(eqIdx + 1)

  let value = rawValue
  try {
    value = decodeURIComponent(rawValue)
  } catch {
    value = rawValue
  }

  const cookie: ParsedCookie = {
    name: nameValue.slice(0, eqIdx),
    value,
  }

  for (const attr of attrs) {
    const [key, val] = attr.split('=').map(s => s.trim())
    switch (key.toLowerCase()) {
      case 'httponly':
        cookie.httpOnly = true
        break
      case 'secure':
        cookie.secure = true
        break
      case 'path':
        cookie.path = val
        break
      case 'domain':
        cookie.domain = val
        break
      case 'samesite':
        cookie.sameSite = val.toLowerCase() as ParsedCookie['sameSite']
        break
      case 'max-age':
        if (Number(val) > 0) cookie.maxAge = Number(val)
        break
      case 'expires':
        cookie.expires = new Date(val)
        break
    }
  }

  return cookie
}
