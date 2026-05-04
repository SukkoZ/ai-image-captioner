require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.post("/api/messages", async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey.includes("your-actual-key-here")) {
    return res.status(500).json({
      error: {
        message:
          "ANTHROPIC_API_KEY is not configured. Please set it in your .env file.",
      },
    });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(502).json({
      error: { message: "Failed to reach the Anthropic API. " + err.message },
    });
  }
});

app.listen(PORT, () => {
  console.log(`✓ Proxy server running on http://localhost:${PORT}`);
}).on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`✗ Port ${PORT} is already in use. Kill the existing process first:\n  npx kill-port ${PORT}`);
  } else {
    console.error("✗ Server error:", err.message);
  }
  process.exit(1);
});
