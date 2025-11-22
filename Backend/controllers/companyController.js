// Backend/controllers/companyController.js
const Company = require("../models/Company");

exports.createCompany = async (req, res) => {
    try {
        const { name, description, location, logo, website, industry, founded } = req.body;

        if (!name || !description || !location) {
            return res.status(400).json({ message: "Name, description, and location are required" });
        }

        const newCompany = new Company({
            name,
            description,
            location,
            logo,
            website,
            industry,
            founded
        });

        await newCompany.save();
        res.status(201).json(newCompany);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error creating company" });
    }
};

exports.getAllCompanies = async (req, res) => {
    try {
        const companies = await Company.find();
        res.json(companies);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching companies" });
    }
};

exports.getCompanyById = async (req, res) => {
    try {
        const { companyId } = req.params;
        const company = await Company.findById(companyId);

        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }

        res.json(company);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching company" });
    }
};
