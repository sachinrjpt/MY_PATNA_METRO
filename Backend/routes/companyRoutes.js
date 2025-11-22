// Backend/routes/companyRoutes.js
const express = require("express");
const router = express.Router();
const companyController = require("../controllers/companyController");

router.post("/", companyController.createCompany);
router.get("/", companyController.getAllCompanies);
router.get("/:companyId", companyController.getCompanyById);

module.exports = router;
