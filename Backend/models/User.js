const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
    companyId: { type: String }, // optional: associate user with a company
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
