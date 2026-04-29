
const Groq = require('groq-sdk');


const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const algo=async(req,res) => {
    const { code } = req.body;

    if (!code) return res.status(400).json({ error: "Code is required" });

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an expert code analyzer. Identify the algorithm name and provide time complexity. Return ONLY a JSON object: { \"algoName\": \"string\", \"complexity\": \"string\", \"explanation\": \"string\" }"
                },
                {
                    role: "user",
                    content: `Analyze this code:\n${code}`
                }
            ],
            model: "openai/gpt-oss-120b",
            response_format: { type: "json_object" }
        });

        const result = JSON.parse(chatCompletion.choices[0].message.content);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Analysis failed" });
    }
};

module.exports={algo}