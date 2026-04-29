const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
    code: { type: String, required: true },
    language: { type: String, required: true },
    output: { type: String },
    executionTime: { type: String },
    complexity: {
        bigO: { type: String, default: "N/A" },
        bigOmega: { type: String, default: "N/A" },
        bigTheta: { type: String, default: "N/A" },
        space: { type: String, default: "N/A" }
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('editor', AnalysisSchema);