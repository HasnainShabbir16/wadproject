const { getDB } = require("./mongodb");

const collection = () => getDB().collection("feedback");

// Save customer feedback
async function create(feedback) {
    const result = await collection().insertOne({
        ...feedback,
        createdAt: new Date()
    });

    return collection().findOne({
        _id: result.insertedId
    });
}

// Get all feedback
async function findAll() {
    return collection().find().sort({ createdAt: -1 }).toArray();
}

module.exports = { create, findAll };