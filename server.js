const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Post = require("./models/Post");
const User = require("./models/User");

const app = express();
app.use(express.json());

/* =========================
   CONNECT DATABASE
========================= */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* =========================
   TEST ROUTE
========================= */
app.get("/", (req, res) => {
  res.send("API Running");
});

/* =========================
   USER ROUTES
========================= */

// Create User
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   POST ROUTES (CRUD)
========================= */

// CREATE POST
app.post("/posts", async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL POSTS + populate author
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find().populate("authorId");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// DELETE POST
app.delete("/posts/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TOP 3 RECENT POSTS
// ✅ TOP ROUTE FIRST
app.get("/posts/top", async (req, res) => {
    try {
      const posts = await Post.find()
        .sort({ createdAt: -1 })
        .limit(3);
  
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // ✅ THEN ONLY ONE :id route
  app.get("/posts/:id", async (req, res) => {
    try {
      const post = await Post.findById(req.params.id).populate("authorId");
  
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
  
      res.json(post);
    } catch (err) {
      res.status(400).json({ error: "Invalid ID" });
    }
  });

/* =========================
   SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 