const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const journalRoutes = require("./routes/journalRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/journal", journalRoutes);

const PORT = 5001;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});