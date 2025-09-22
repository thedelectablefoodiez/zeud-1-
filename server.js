// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // allow requests from your React app
app.use(express.json()); // parse JSON request bodies

// Chat route
app.post("/chat", (req, res) => {
  const userMsg = req.body.message;
  console.log("User said:", userMsg);

  // simple bot logic for now
  let reply = "I'm not sure what you mean.";
  if (userMsg) {
    reply = `You said: "${userMsg}". This is Zeud replying 🚀`;
  }

  res.json({ reply });
});

// Default route (to test server is alive)
app.get("/", (req, res) => {
  res.send("Zeud Chatbot backend is running.");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
