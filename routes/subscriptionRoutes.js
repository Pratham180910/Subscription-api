const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

// Upgrade subscription (User must be logged in)
router.post("/upgrade", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    await pool.query(
      `UPDATE users
       SET is_premium = true,
           subscription_expires_at = NOW() + INTERVAL '30 days'
       WHERE id = $1`,
      [userId]
    );

    res.json({
      message: "Subscription upgraded successfully 🚀",
      expires_in: "30 days"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;