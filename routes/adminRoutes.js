const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// GET all users (Admin only)
router.get("/users", verifyToken, adminOnly, async (req, res) => {
  try {
    const users = await pool.query(
      "SELECT id, email, role, is_premium FROM users"
    );
    res.json(users.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;