const Analysis = require('../models/space.Model');

const SpaceComplexity = async (req, res) => {
    try {
        const { code } = req.body;

        // Space Complexity Rules (The "Model" logic)
        const rules = [
            { regex: /\[.*\]\[.*\]|new\s+.*\d+\]\[\d+\]/g, result: "O(n²)", info: "2D Matrix/Nested structure detected." },
            { regex: /\[.*\]|new\s+Array|List<|vector<|ArrayList|\[\s*\]/g, result: "O(n)", info: "Linear Data Structure (Array/List) detected." },
            { regex: /Map<|HashMap|Set<|HashSet|dict\(\)/g, result: "O(n)", info: "Hash-based storage detected." },
            { regex: /(?:def|function|void|int)\s+(\w+)\(.*\)\s*{?[\s\S]*?\1\(.*\)/g, result: "O(n)", info: "Recursion detected (Uses Stack Space)." }
        ];

        let analysisResult = { complexity: "O(1)", reason: "No extra space used." };

        for (let rule of rules) {
            if (rule.regex.test(code)) {
                analysisResult = { complexity: rule.result, reason: rule.info };
                break;
            }
        }

        // Database mein save karna (Optional)
        const newRecord = new Analysis({
            codeSnippet: code,
            complexity: analysisResult.complexity,
            reason: analysisResult.reason
        });
        await newRecord.save();

        res.json(analysisResult);

    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
};

module.exports = { SpaceComplexity };