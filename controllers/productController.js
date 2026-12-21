
const mongoose = require("mongoose");
const Product = require("../models/productModel");

function validId(id) {
    return mongoose.isValidObjectId(id);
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

module.exports = {
    getProducts,
    getProduct
};
