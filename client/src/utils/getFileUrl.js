// Product photos are stored on the backend (server/uploads) and the
// API only returns a relative path like "/uploads/xxx.jpg". Frontend
// and backend run on different origins/ports (5173 vs 5000 in dev,
// and different domains entirely in production), so a relative path
// resolves against the WRONG origin if used as-is in <img src>.
// This resolves it against the backend's origin instead.
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const SERVER_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

export function getFileUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith("blob:")) return path;
  return `${SERVER_ORIGIN}${path}`;
}
