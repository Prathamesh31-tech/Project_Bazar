const jwt = require("jsonwebtoken");

const adminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({ success: false, message: "Admin token is required." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev-secret-key");

    if (decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin access denied." });
    }

    req.admin = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid admin token." });
  }
};

module.exports = adminAuth;
