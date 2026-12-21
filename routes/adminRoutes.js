const express = require("express");
const controller = require("../controllers/adminController");

const router = express.Router();

router.get("/products", controller.getProducts);
router.get("/products/:id", controller.getProduct);
router.post("/products", controller.upload.single("image"), controller.createProduct);
router.put("/products/:id", controller.upload.single("image"), controller.updateProduct);
router.delete("/products/:id", controller.deleteProduct);

module.exports = router;
