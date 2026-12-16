
const express = require("express");
const controller = require("../controllers/productController");
const feedbackController = require("../controllers/feedbackController");

const router = express.Router();

// Perfume products
router.get("/products", controller.getProducts);
router.get("/products/:id", controller.getProduct);

router.post(
    "/products",
    controller.upload.single("image"),
    controller.createProduct
);

router.put(
    "/products/:id",
    controller.upload.single("image"),
    controller.updateProduct
);

router.delete("/products/:id", controller.deleteProduct);

// Customer feedback
router.post("/feedback", feedbackController.createFeedback);
router.get("/feedback", feedbackController.getFeedback);

module.exports = router;
