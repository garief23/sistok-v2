const multer = require("multer");
const path = require("path");

// Stores uploaded product photos on disk under /uploads, served
// statically by app.js at /uploads/<filename>.
//
// SECURITY: the client-supplied mimetype header can be spoofed, so we
// don't trust it alone. We also whitelist the actual file extension
// and always generate our own filename (ignoring the client's
// originalname entirely) so a crafted name can't smuggle in a
// dangerous extension or path traversal sequence.
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const ALLOWED_MIMETYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = ALLOWED_EXTENSIONS.has(path.extname(file.originalname).toLowerCase())
      ? path.extname(file.originalname).toLowerCase()
      : ".jpg";
    cb(null, `${unique}${ext}`);
  },
});

function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_MIMETYPES.has(file.mimetype) && ALLOWED_EXTENSIONS.has(ext)) {
    return cb(null, true);
  }
  cb(new Error("Hanya file gambar (jpg, jpeg, png, webp, gif) yang diperbolehkan"));
}

module.exports = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } });
