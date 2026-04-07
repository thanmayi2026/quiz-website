const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/quizDB");

const Score = mongoose.model("Score", {
  score: Number
});

app.post("/save-score", async (req, res) => {
  const newScore = new Score(req.body);
  await newScore.save();
  res.send("Score saved");
});

app.get("/scores", async (req, res) => {
  const scores = await Score.find();
  res.json(scores);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});