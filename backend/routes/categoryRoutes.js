const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// GET all
router.get("/", categoryController.getAllCategories);

// GET by ID
router.get("/:id", categoryController.getCategoryById);

// POST create
router.post("/", categoryController.upload, categoryController.createCategory);

// PUT update
router.put("/:id", categoryController.upload, categoryController.updateCategory);

// DELETE
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;
