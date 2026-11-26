const crypto = require("crypto");

const secret = process.env.AUTH_SECRET || "barbieriapp-change-this-secret";

function base64Url(value) {
  return Buffer.from(value).toString("base64url");
}

function sign(value) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

function createToken(usuario) {
  const payload = base64Url(JSON.stringify({
    usuarioId: usuario.usuario_id,
    escolaId: usuario.escola_id,
    acesso: usuario.tipo_acesso,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  }));

  return `${payload}.${sign(payload)}`;
}

function verifyToken(token) {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, signature] = parts;
  if (signature !== sign(payload)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

function requireAuth(request, response, next) {
  const authorization = request.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : null;
  const session = verifyToken(token);

  if (!session) {
    return response.status(401).json({
      sucesso: false,
      mensagem: "Sessão expirada. Entre novamente.",
    });
  }

  request.auth = session;
  next();
}

module.exports = { createToken, requireAuth };
