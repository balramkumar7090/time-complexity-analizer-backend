const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const getAIResponse = async (req, res) => {
    const { prompt } = req.body;

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a helpful Personal AI Assistant. Respond concisely and clearly."
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
             model: "openai/gpt-oss-120b", // Aap model change kar sakte hain
        });

        res.json({ response: chatCompletion.choices[0].message.content });
    } catch (error) {
        console.error("Groq Error:", error);
        res.status(500).json({ error: "AI response failed" });
    }
};

module.exports = { getAIResponse };