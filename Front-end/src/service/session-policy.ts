// Client-side checks only decide whether to restore the UI. The API validates JWTs.
export function canRestoreSession(token: string, user: { id?: unknown }, now = Date.now()) {
  try {
    const encoded = token.split('.')[1]
    const claims = JSON.parse(atob(encoded.replace(/-/g, '+').replace(/_/g, '/')))
    return typeof claims.exp === 'number' && claims.exp * 1000 > now &&
      typeof claims.sub === 'string' && claims.sub === user.id &&
      (claims.demo === true ? claims.sub.startsWith('demo:') : /^[a-f\d]{24}$/i.test(claims.sub))
  } catch { return false }
}

export function shouldEndSession(status: number, url: string, sentAuthorization: unknown, currentToken: string | null) {
  return status === 401 && !url.startsWith('/auth/') && Boolean(currentToken) &&
    sentAuthorization === `Bearer ${currentToken}`
}
