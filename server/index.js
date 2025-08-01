const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

app.get("/api/intern", (req, res) => {
  res.json({
    name: "Gayatri Gagare",
    referralCode: "gayatri2025",
    totalDonations: 3500
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Alice", donations: 4000 },
    { name: "Gayatri", donations: 3500 },
    { name: "Bob", donations: 3200 }
  ]);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));