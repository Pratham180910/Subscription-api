const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/authMiddleware");
const adminRoutes = require("./routes/adminRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/subscription", subscriptionRoutes);

// ================= ROOT ROUTE =================
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "Database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database connection failed" });
  }
});

// ================= AUTH ROUTES =================
app.use("/api/auth", authRoutes);

// ================= PROTECTED ROUTE =================
app.get("/api/content/premium", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      "SELECT is_premium, subscription_expires_at FROM users WHERE id = $1",
      [userId]
    );

    const user = result.rows[0];

    if (!user.is_premium) {
      return res.status(403).json({ error: "You are not a premium user." });
    }

    if (!user.subscription_expires_at || new Date(user.subscription_expires_at) < new Date()) {
      return res.status(403).json({ error: "Subscription expired." });
    }

    res.json({
      message: "Welcome to Premium Content 🔥",
      expires_at: user.subscription_expires_at,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});