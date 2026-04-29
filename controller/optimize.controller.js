const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const optimize = async (req, res) => {
  try {
    const { code } = req.body;

    const chat = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `Optimize this code and explain:
${code}`
        }
      ],
      model: "openai/gpt-oss-120b",
    });

    res.json({
      result: chat.choices[0].message.content
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { optimize };