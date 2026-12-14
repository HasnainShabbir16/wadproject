
const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGODB_URI);

let database;

async function connectDB() {
    await client.connect();
    database = client.db("penhaligons");
    console.log("MongoDB Connected");
}

function getDB() {
    return database;
}

module.exports = { connectDB, getDB };
