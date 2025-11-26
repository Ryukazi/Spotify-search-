const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "Spotdown API Running",
    owner: "Denish"
  });
});

app.get("/api/song", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        status: false,
        message: "❌ Missing query parameter"
      });
    }

    const apiUrl = `https://spotdown.org/api/song-details?url=${encodeURIComponent(query)}`;

    const response = await axios.get(apiUrl);

    res.json({
      status: true,
      creator: "Denish",
      result: response.data
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: "❌ API Failed",
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("✅ Server running on port", PORT);
});
