const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const Analysis = require('../models/editor.model');
const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const editor = async (req, res) => {
    const { code, language } = req.body;
    
    if (!code || !language) {
        return res.status(400).json({ error: "Code and Language are required" });
    }

    const start = process.hrtime();
    let command = "";
    const tempDir = path.join(__dirname, '../temp');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

    const fileId = Date.now();
    const baseFileName = `file_${fileId}`;
    let filePath = "";
    let executablePath = "";
    const lang = language.toLowerCase();

    // --- LOGIC FOR DIFFERENT LANGUAGES ---
    if (lang === "javascript") {
        const safeCode = code.replace(/"/g, '\\"').replace(/\n/g, ' ');
        command = `node -e "${safeCode}"`;
    } 
    else if (lang === "python") {
        filePath = path.join(tempDir, `${baseFileName}.py`);
        fs.writeFileSync(filePath, code);
        command = `python3 ${filePath}`;
    } 
    else if (lang === "c") {
        filePath = path.join(tempDir, `${baseFileName}.c`);
        executablePath = path.join(tempDir, `${baseFileName}.out`);
        fs.writeFileSync(filePath, code);
        command = `gcc ${filePath} -o ${executablePath} && ${executablePath}`;
    } 
    else if (lang === "cpp" || lang === "c++") {
        filePath = path.join(tempDir, `${baseFileName}.cpp`);
        executablePath = path.join(tempDir, `${baseFileName}.out`);
        fs.writeFileSync(filePath, code);
        command = `g++ ${filePath} -o ${executablePath} && ${executablePath}`;
    } 
    else if (lang === "java") {
        const javaDir = path.join(tempDir, `java_${fileId}`);
        fs.mkdirSync(javaDir);
        // Important: Replace any class name with 'Main' for consistency
        const javaCode = code.replace(/public\s+class\s+\w+/, "public class Main");
        filePath = path.join(javaDir, "Main.java");
        fs.writeFileSync(filePath, javaCode);
        command = `javac ${filePath} && java -cp ${javaDir} Main`;
    }

    // --- EXECUTE COMMAND ---
    exec(command, async (error, stdout, stderr) => {
        const end = process.hrtime(start);
        const timeTaken = `${(end[0] * 1000 + end[1] / 1000000).toFixed(3)} ms`;
        
        // If compilation or execution fails, return stderr
        const terminalOutput = error ? (stderr || error.message).trim() : stdout.trim() || "Success: No Output";

        try {
            // Groq AI Analysis
            const aiResponse = await groq.chat.completions.create({
                messages: [
                    { role: "system", content: "Analyze code complexity accurately. Return JSON ONLY: { 'bigO': '', 'bigOmega': '', 'bigTheta': '', 'space': '' }." },
                    { role: "user", content: `Code Language: ${lang}\n\nCode:\n${code}` }
                ],
                 model: "openai/gpt-oss-120b",
                response_format: { type: "json_object" }
            });

            const complexity = JSON.parse(aiResponse.choices[0].message.content);

            const result = await Analysis.create({
                code, language: lang, output: terminalOutput, executionTime: timeTaken, complexity
            });

            res.json(result);

            // Cleanup temp files after 5 seconds
            setTimeout(() => {
                try {
                    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
                    if (executablePath && fs.existsSync(executablePath)) fs.unlinkSync(executablePath);
                } catch (e) { console.log("Cleanup error ignored"); }
            }, 5000);

        } catch (err) {
            res.status(500).json({ error: "AI Error", output: terminalOutput });
        }
    });
};

module.exports = { editor };