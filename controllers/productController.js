
const multer = require("multer");
const path = require("path");
const mongoose = require("mongoose");
const Product = require("../models/productModel");

const storage = multer.diskStorage({
    destination: path.join(__dirname, "..", "public", "uploads"),
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname.replace(/[^a-zA-Z0-9_.-]/g, "-"));
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        cb(null, /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype));
    }
});

function validId(id) {
    return mongoose.isValidObjectId(id);
}

function productData(body, file) {
    const data = {
        name: body.name?.trim(),
        category: body.category?.trim(),
        price: Number(body.price),
        stock: Number(body.stock),
        size: body.size?.trim() || "",
        description: body.description?.trim() || ""
    };

    if (file) data.image = "/uploads/" + file.filename;
    else if (body.image) data.image = body.image.trim();
    return data;
}

// Get all perfumes
async function getProducts(req, res, next) {
    try {
        const filter = {};
        if (req.query.category) filter.category = req.query.category;
        const sort = req.query.sort === "priceAsc"
            ? { price: 1 }
            : req.query.sort === "priceDesc"
                ? { price: -1 }
                : { createdAt: -1 };

        const products = await Product.find(filter).sort(sort);
        res.json(products);
    } catch (error) {
        next(error);
    }
}

// Get perfume by ID
async function getProduct(req, res, next) {
    try {
        if (!validId(req.params.id)) {
            return res.status(404).json({ message: "Product not found" });
        }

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
        const product = productData(req.body, req.file);

        if (!product.name || !product.category || !Number.isFinite(product.price) ||
            product.price < 0 || !Number.isInteger(product.stock) || product.stock < 0) {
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
        if (!validId(req.params.id)) {
            return res.status(404).json({ message: "Product not found" });
        }

        const product = productData(req.body, req.file);
        Object.keys(product).forEach(key => {
            if (product[key] === undefined) delete product[key];
        });

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: product },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updatedProduct);
    } catch (error) {
        next(error);
    }
}

// Delete perfume
async function deleteProduct(req, res, next) {
    try {
        if (!validId(req.params.id)) {
            return res.status(404).json({ message: "Product not found" });
        }

        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: "Product not found" });
        }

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
