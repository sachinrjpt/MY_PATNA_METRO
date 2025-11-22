// Backend/controllers/postController.js
const Post = require("../models/Post");
const Company = require("../models/Company");
const path = require("path");
const mongoose = require('mongoose');

exports.createPost = async (req, res) => {
    try {
        // multer will handle file, available at req.file

        const { title, description, date, status, companyId } = req.body;

        if (!title || !description || !date || !companyId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

        const post = new Post({
            title,
            description,
            date: new Date(date),
            status: status || "draft",
            imageUrl,
            companyId,
            author: req.user ? req.user.id : undefined
        });

        await post.save();
        res.status(201).json(post);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while creating post" });
    }
};

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching posts" });
    }
};

exports.getPostById = async (req, res) => {
    try {
        const { postId } = req.params;  // Get postId from URL params
        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.json(post);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching post" });
    }
};

exports.getPostsByCompany = async (req, res) => {
    try {
        // expects { companyId } in query parameters
        const { companyId } = req.query;  // Use query params for companyId
        if (!companyId) return res.status(400).json({ message: "companyId required" });

        const posts = await Post.find({ companyId }).sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching company posts" });
    }
};


exports.getPosts = async (req, res) => {
    try {
        const { companyId } = req.query;  // Get companyId from query parameters

        console.log("Received companyId:", companyId);  // Log the received companyId for debugging

        let posts;

        if (companyId) {
            // Ensure companyId is a valid ObjectId
            if (!mongoose.Types.ObjectId.isValid(companyId)) {
                return res.status(400).json({ message: "Invalid companyId" });
            }

            console.log("Fetching posts for companyId:", companyId);  // Debugging line to confirm it's querying with the right companyId

            // Convert companyId to ObjectId before querying
            posts = await Post.find({ companyId: mongoose.Types.ObjectId(companyId) }).sort({ createdAt: -1 });
        } else {
            console.log("Fetching all posts as no companyId was provided");  // Debugging line when no companyId is passed

            posts = await Post.find().sort({ createdAt: -1 });
        }

        console.log("Found posts:", posts);  // Log the found posts to inspect the result
        res.json(posts);  // Return filtered posts
    } catch (err) {
        console.error('Error fetching posts:', err);
        res.status(500).json({ message: "Error fetching posts", error: err.message });
    }
};

exports.getUniqueCompanyIds = async (req, res) => {
    try {
        const companyIds = await Post.distinct("companyId");
        res.json(companyIds);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching company IDs" });
    }
};



