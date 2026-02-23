const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const menuRoutes = require("./routes/menuRoutes");

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Tasty Bites API is running!" });
});

app.use("/api/menu", menuRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));