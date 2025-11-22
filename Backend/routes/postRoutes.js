// Backend/routes/postRoutes.js
const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Create post (protected)
router.post("/", authMiddleware, upload.single("image"), postController.createPost);

// Get all posts (public or protected as you want)
router.get("/", postController.getAllPosts);
router.get("/:postId", postController.getPostById);

// Get posts by companyId (POST as required)
router.post("/company", postController.getPostsByCompany);
router.get("/companies", postController.getUniqueCompanyIds);

module.exports = router;
