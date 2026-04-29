const Analysis = require("../models/analizer.model")

const analyzeCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: "Code is required" });
    }

    let complexity = "O(1)";

    const forLoop = (code.match(/for/g) || []).length;
    const whileLoop = (code.match(/while/g) || []).length;

    const totalLoops = forLoop + whileLoop;

    if (totalLoops === 1) {
      complexity = "O(n)";
    } else if (totalLoops === 2) {
      complexity = "O(n²)";
    } else if (totalLoops > 2) {
      complexity = "O(n^k)";
    }

    // ✅ SAVE TO DATABASE
    const analysis = new Analysis({
      code,
      result: complexity,
      loopsDetected: totalLoops,
    });

    await analysis.save();

    return res.status(200).json({
      result: complexity,
      loopsDetected: totalLoops,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { analyzeCode };