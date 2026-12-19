const Feedback = require("../models/feedbackModel");

async function createFeedback(req, res, next) {
    try {
        const feedback = {
            name: req.body.name?.trim(),
            email: req.body.email?.trim(),
            rating: req.body.rating ? Number(req.body.rating) : undefined,
            subject: req.body.subject?.trim(),
            message: req.body.message?.trim()
        };

        if (!feedback.name || !feedback.message) {
            return res.status(400).json({ message: "Name and feedback are required" });
        }

        const newFeedback = await Feedback.create(feedback);
        res.status(201).json(newFeedback);
    } catch (error) {
        next(error);
    }
}

async function getFeedback(req, res, next) {
    try {
        const feedback = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedback);
    } catch (error) {
        next(error);
    }
}

module.exports = { createFeedback, getFeedback };
