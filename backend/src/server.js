require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");
const { testConnection } = require("./config/db");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", async (req, res, next) => {
  try {
    await testConnection();
    res.json({ success: true, message: "API healthy and database connected" });
  } catch (error) {
    next(error);
  }
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
