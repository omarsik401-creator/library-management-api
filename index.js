require("dotenv").config();

const express = require("express");
const dbConnect = require("./config/db-connect");
const bookRoutes = require("./routes/book-routes");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/books", bookRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "Route not found",
  });
});

const startServer = async () => {
  try {
    await dbConnect();

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
