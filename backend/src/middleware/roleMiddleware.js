// backend/src/middleware/roleMiddleware.js

// Only admin can access
export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin rights required" });
  }
  next();
};

// Admin + extension rights
export const extensionOnly = (req, res, next) => {
  if (!req.user || (req.user.role !== "admin" && req.user.role !== "extension")) {
    return res.status(403).json({ message: "Extension rights required" });
  }
  next();
};

// Any authenticated user
export const baseOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Authentication required" });
  }
  next();
};
