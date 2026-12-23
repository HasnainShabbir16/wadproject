
const express = require("express");
const controller = require("../controllers/productController");
const adminController = require("../controllers/adminController");
const feedbackController = require("../controllers/feedbackController");

const router = express.Router(); //router object to define routes for the product-related endpoints

// Perfume products
router.get("/products", controller.getProducts);
router.get("/products/:id", controller.getProduct);

// Customer feedback
router.post("/feedback", feedbackController.createFeedback);
router.get("/feedback", feedbackController.getFeedback);

module.exports = router;
