const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Example API endpoint
app.post("/api/message", (req, res) => {
  const userMessage = req.body.message;
  res.json({ reply: `Server received: ${userMessage}` });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
