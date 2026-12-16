
const multer = require("multer");
const path = require("path");
const Product = require("../models/productModel");

// Image upload setup
const storage = multer.diskStorage({
    destination: "public/uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Get all perfumes
async function getProducts(req, res, next) {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        next(error);
    }
}

// Get perfume by ID
async function getProduct(req, res, next) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
}

// Add new perfume
async function createProduct(req, res, next) {
    try {
        const product = {
            ...req.body,
            image: req.file ? "/uploads/" + req.file.filename : req.body.image
        };

        if (!product.name || !product.category || !product.price) {
            return res.status(400).json({
                message: "Required fields are missing"
            });
        }

        const newProduct = await Product.create(product);
        res.status(201).json(newProduct);
    } catch (error) {
        next(error);
    }
}

// Update perfume
async function updateProduct(req, res, next) {
    try {
        const product = {
            ...req.body
        };

        if (req.file) {
            product.image = "/uploads/" + req.file.filename;
        }

        const updatedProduct = await Product.update(req.params.id, product);
        res.json(updatedProduct);
    } catch (error) {
        next(error);
    }
}

// Delete perfume
async function deleteProduct(req, res, next) {
    try {
        await Product.remove(req.params.id);
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    upload
};
