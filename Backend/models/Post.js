const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    imageUrl: { type: String }, // path/URL to uploaded image
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",  // Reference to Company model
        required: true
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Post", PostSchema);
