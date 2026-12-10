require("dotenv").config();
const express = require("express");
const connectDb = require("./config/db");
const app = express();
const cors = require("cors");
const port = process.env.PORT;
const billRoutes = require("./routes/billingRoutes");
const userRoutes = require("./routes/userRoutes");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/bill", billRoutes);
app.use("/api/user", userRoutes);

app.listen(5000, () => {
  try {
    console.log(`Server is running on port ${port}`);
    connectDb();
  } catch {
    console.log("server failed");
  }
});
