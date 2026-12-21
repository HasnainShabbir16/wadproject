
const express = require("express");
const controller = require("../controllers/productController");
const adminController = require("../controllers/adminController");
const feedbackController = require("../controllers/feedbackController");

const router = express.Router();

// Perfume products
router.get("/products", controller.getProducts);
router.get("/products/:id", controller.getProduct);

router.post(
    "/products",
    adminController.upload.single("image"),
    adminController.createProduct
);

router.put(
    "/products/:id",
    adminController.upload.single("image"),
    adminController.updateProduct
);

router.delete("/products/:id", adminController.deleteProduct);

// Customer feedback
router.post("/feedback", feedbackController.createFeedback);
router.get("/feedback", feedbackController.getFeedback);

module.exports = router;
