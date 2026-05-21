const express = require("express");

const router = express.Router();

const productController = require("../controllers/product.controllers.js");
const adminAuth = require("../middleware/auth.middleware.js");

// CREATE PRODUCT
router.post( "/create", adminAuth, productController.createProduct);

// GET ALL PRODUCTS
router.get("/", productController.getAllProducts);

// GET SINGLE PRODUCT
router.get("/:id",productController.getSingleProduct);

// UPDATE PRODUCT
router.put("/update/:id",adminAuth,productController.updateProduct);

// DELETE PRODUCT
router.delete("/delete/:id",adminAuth,productController.deleteProduct);

module.exports = router;