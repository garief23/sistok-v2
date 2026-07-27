const jwt = require("jsonwebtoken");
const config = require("../config/config.js");

// Stateless access + refresh tokens (no refresh_tokens table, matching
// the requested 10-table schema). Revocation-on-logout is handled
// client-side by discarding the tokens; for stricter revocation later,
// swap this for a DB-backed token store without touching callers.
function signAccessToken(user) {
  return jwt.sign({ sub: user.id, role: user.Role?.name }, config.jwt.accessSecret, {
    expiresIn: config.jwt.accessExpires,
  });
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user.id }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpires,
  });
}

function verifyAccessToken(token) {
  return jwt.verify(token, config.jwt.accessSecret);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, config.jwt.refreshSecret);
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken };
