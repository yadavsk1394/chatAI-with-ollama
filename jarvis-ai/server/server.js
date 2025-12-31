const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());
console.log("✅ Express server is starting...");
const OLLAMA_URL = "http://localhost:11434/api/generate"; // Local Ollama LLM
app.get("/", (req, res) => {
  res.send("Server is running. Use POST /chat to talk to AI.");
});
// Text → Text endpoint
app.post("/chat", async (req, res) => {
 
  console.log("POST /chat called");
  console.log("Request body:", req.body);
   try {
    const { message } = req.body;
    console.log("❌ No message provided");
  
    if (!message) return res.status(400).json({ error: "Message is required" });
 console.log("Calling Ollama with prompt:", message);

    // Call Ollama
    const response = await axios.post(OLLAMA_URL, {
      model: "mistral",       // change model if you want
      prompt: message,
      stream: false
    });

    console.log("Ollama response:", response.data.response);
    const reply = response.data.response;
    res.json({ reply });

  } catch (err) {
     console.log("❌ ERROR:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
const HOST = "0.0.0.0"; // Bind to all interfaces

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
