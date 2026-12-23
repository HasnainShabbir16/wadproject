const express = require("express");
const path = require("path");
require("dotenv").config();
const { connectDB } = require("./models/mongodb");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
//middleware to parse incoming requests with JSON payloads and URL-encoded data, and to serve static files from the "public" and "views" directories
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //middleware used to pares the incoming data submitted through forms
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "views")));

// API routes
app.use("/api", productRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});
//exrpress error handling middleware
app.use((error, req, res, next) => {
    console.error(error);
    const status = error.status || 500;
    res.status(status);

    if (req.originalUrl.startsWith("/api/")) {
        return res.json({ message: status === 500 ? "Internal server error" : error.message });
    }

    res.status(status).sendFile(path.join(__dirname, "views", "500.html"));
});

// Start server
connectDB().then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
        console.log(`Penhaligon's server running at http://localhost:${port}`);
    });
}).catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
});
