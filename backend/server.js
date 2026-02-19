require("dotenv").config();
const express = require("express");
const cors = require("cors");
const adminRoutes = require("./routes/adminRoutes");
const linkRoutes = require("./routes/linkRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/logos", express.static("store-logo"));
app.use("/api/links", linkRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});