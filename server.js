const express = require("express");
const app = express();

app.use(express.json());

app.post("/location", (req, res) => {
  const { lat, lng } = req.body;
  console.log("User location:", lat, lng);
  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Server running");
});