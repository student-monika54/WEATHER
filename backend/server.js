// backend/server.js
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// enable CORS so frontend can call backend
app.use(cors());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city || "Delhi";
    const apiKey = process.env.API_KEY;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather from OpenWeather API");
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
