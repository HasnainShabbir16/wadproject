require("dotenv").config();
const { connectDB, closeDB } = require("../models/mongodb");
const Product = require("../models/productModel");

const products = [
    { name: "The Tragedy of Lord George", category: "Men", price: 18500, stock: 12, size: "75ml", description: "A sophisticated aromatic fragrance with brandy and woody notes.", image: "/uploads/img01.jpg" },
    { name: "The Favourite", category: "Women", price: 16800, stock: 15, size: "100ml", description: "A bright floral perfume inspired by warm mimosa and violet.", image: "/uploads/img1.jpg" },
    { name: "Halfeti", category: "Unisex", price: 21000, stock: 8, size: "100ml", description: "A rich leather and oud fragrance with rose and saffron.", image: "/uploads/img04.jpg" },
    { name: "Blazing Mister Sam", category: "Men", price: 19800, stock: 10, size: "75ml", description: "A warm, confident fragrance of spice, vanilla and woods.", image: "/uploads/img2.jpg" },
    { name: "William Penhaligon", category: "Unisex", price: 19200, stock: 7, size: "75ml", description: "A heritage fragrance with lavender, clove and sandalwood.", image: "/uploads/img3.jpg" },
    { name: "Sartorial", category: "Men", price: 17500, stock: 14, size: "100ml", description: "An elegant fougere inspired by the traditional tailor's workshop.", image: "/uploads/img5.jpg" },
    { name: "Home Diffusers", category: "Home", price: 9500, stock: 20, size: "200ml", description: "A refined home diffuser for a lasting, elegant atmosphere.", image: "/uploads/HomeDiffusers.jpg" },
    { name: "Home Fragrance", category: "Home", price: 12000, stock: 18, size: "240g", description: "A scented candle with warm and comforting aromatic notes.", image: "/uploads/homefragrance.jpg" }
];

async function seed() {
    await connectDB();
    if (await Product.countDocuments() === 0) await Product.insertMany(products);
    console.log("Seeded perfume products.");
    await closeDB();
}

seed().catch(async error => {
    console.error(error);
    await closeDB();
    process.exit(1);
});
