const { ObjectId } = require("mongodb");
const { getDB } = require("./mongodb");

const collection = () => getDB().collection("products");

// Get all perfumes
async function findAll() {
    return collection().find().toArray();
}

// Get perfume by ID
async function findById(id) {
    return collection().findOne({ _id: new ObjectId(id) });
}

// Add a new perfume
async function create(product) {
    const result = await collection().insertOne(product);
    return findById(result.insertedId.toString());
}

// Update perfume
async function update(id, product) {
    await collection().updateOne(
        { _id: new ObjectId(id) },
        { $set: product }
    );

    return findById(id);
}

// Delete perfume
async function remove(id) {
    return collection().deleteOne({ _id: new ObjectId(id) });
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};