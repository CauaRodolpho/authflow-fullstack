import jwt from "jsonwebtoken";

export function requireAuth(request, response, next) {
  const token = request.headers.authorization?.replace(/^Bearer\s+/i, "");
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return response.status(401).json({ error: "Acesso nao autorizado" });
  try {
    request.account = jwt.verify(token, secret, { algorithms: ['HS256'] });
    if (request.account.demo || typeof request.account.sub !== 'string' || !/^[a-f\d]{24}$/i.test(request.account.sub)) return response.status(401).json({ error: 'Entre novamente. A demonstração usa somente dados locais.' });
    return next();
  } catch {
    return response.status(401).json({ error: "Sessao invalida ou expirada" });
  }
}
