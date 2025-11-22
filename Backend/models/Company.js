// Backend/models/Company.js
const mongoose = require('mongoose');

// Define schema for Company model
const companySchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true }, // Name of the company
        description: { type: String, required: true }, // Short description about the company
        location: { type: String, required: true }, // Location of the company
        logo: { type: String }, // Optional field for company logo URL
        founded: { type: Date }, // Optional: Company founding date
        industry: { type: String }, // Optional: Industry type the company belongs to
        website: { type: String }, // Optional: Website URL
    },
    { timestamps: true } // Automatically adds `createdAt` and `updatedAt` fields
);

// Create Company model from the schema
const Company = mongoose.model('Company', companySchema);

module.exports = Company;
