const { Groq } = require('groq-sdk');


const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const graph=async(req,res) => {
    const { code } = req.body;

    try {
        const completion = await groq.chat.completions.create({
            messages: [{
                role: "system",
                content: "Analyze the code complexity. Return ONLY a JSON object with 'complexity' (string) and 'chartData' which is an array of 5 objects with {n: number, operations: number} representing the growth curve."
            }, {
                role: "user",
                content: code
            }],
           model: "openai/gpt-oss-120b",
            response_format: { type: "json_object" }
        });

        res.json(JSON.parse(completion.choices[0].message.content));
    } catch (error) {
        res.status(500).send("Error analyzing code");
    }
};

module.exports={graph}