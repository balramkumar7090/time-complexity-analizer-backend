const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
    codeSnippet: { type: String, required: true },
    complexity: { type: String, required: true },
    reason: { type: String },
    language: { type: String, default: 'Unknown' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SpaceComplexity', AnalysisSchema);