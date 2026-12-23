
const mongoose = require("mongoose");

async function connectDB() {
    const uri = process.env.MONGODB_URI;
//uniform resource identifier
    if (!uri) {
        throw new Error("MONGODB_URI is not configured");
    }

    await mongoose.connect(uri, {
        dbName: process.env.MONGODB_DB || "penhaligons"
    });

    console.log("MongoDB Connected");
}

async function closeDB() {
    await mongoose.connection.close();
}

module.exports = { connectDB, closeDB };
