require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET =
  process.env.JWT_SECRET || "OnlineLearningPlatform2026";

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Frontend
app.use(express.static(path.join(__dirname, "public")));

// ==============================
// MongoDB Connection
// ==============================
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/lms")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });

// ==============================
// User Schema
// ==============================
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// ==============================
// Register
// ==============================
app.post("/api/auth/register", async (req, res) => {
  try {

    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields"
      });
    }

    email = email.toLowerCase().trim();

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed
    });

    res.status(201).json({
      success: true,
      message: "Registration Successful"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
});

// ==============================
// Login
// ==============================
app.post("/api/auth/login", async (req, res) => {

  try {

    let { email, password } = req.body;

    if (!email || !password) {

      return res.status(400).json({
        success: false,
        message: "Please enter email and password"
      });

    }

    email = email.toLowerCase().trim();

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        success: false,
        message: "Invalid Email"
      });

    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {

      return res.status(400).json({
        success: false,
        message: "Invalid Password"
      });

    }

    const token = jwt.sign(
      {
        id: user._id
      },
      JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.json({

      success: true,

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,
      message: "Server Error"

    });

  }

});

// ==============================
// JWT Middleware
// ==============================
function auth(req, res, next) {

  const header = req.headers.authorization;

  if (!header) {

    return res.status(401).json({
      message: "Token Missing"
    });

  }

  const token = header.split(" ")[1];

  try {

    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();

  } catch {

    res.status(401).json({
      message: "Invalid Token"
    });

  }

}
// =======================
// FORGOT PASSWORD ROUTE
// =======================
app.post("/api/check-email", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Email not found" });
    }

    res.json({ message: "Email exists" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
app.post("/api/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ==============================
// Profile
// ==============================
app.get("/api/auth/profile", auth, async (req, res) => {

  const user = await User.findById(req.user.id).select("-password");

  res.json({
    success: true,
    user
  });

});

// ==============================
// Home
// ==============================
app.get("/", (req, res) => {

  res.sendFile(path.join(__dirname, "public", "index.html"));

});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {

  console.log(`🚀 Server Running`);
  console.log(`http://localhost:${PORT}`);

});