
const express = require("express");
const path = require("path");
const { connectDB } = require("./models/mongodb");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend pages
app.use(express.static(path.join(__dirname, "views")));

// Static files like images and JavaScript
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api", productRoutes);

// Start server
connectDB().then(() => {
    app.listen(3000, () => {
        console.log("Penhaligon's server running at http://localhost:3000");
    });
}).catch((error) => {
    console.log("Database connection failed:", error);
});
