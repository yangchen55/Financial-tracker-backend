// 1. create expres server -> express
// 2. connect mongo database using mongoose -> mongoose
// 3. GET request to base url
// 4. body parser -> express.bodyparser()
// 5. CORS enable -> cors
// 6. dotenv config -> dotenv

import express from "express";
import cors from "cors"; // 1. Import cors
import dotenv from "dotenv"; // 2. Import dotenv to read .env files
import mongoose from "mongoose";

// Routers
import authRouter from "./src/routes/authRouter.js";
import userRouter from "./src/routes/userRouter.js";
import transactionRouter from "./src/routes/transactionRouter.js";

// Initialize environment variables
dotenv.config();

const PORT = process.env.PORT;
const app = express();

// enable cors
app.use(cors());

// request.body
// application-json
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Financial Tracker API");
});

// routes
// Auth Routes
// /api/v1/auth/*
app.use("/api/v1/auth", authRouter);

// User Routes
app.use("/api/v1/users", userRouter);

// Transaction Routes
app.use("/api/v1/transactions", transactionRouter);

// mongodb connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, (err) => {
      if (err) {
        console.log(err);
        console.log("Server not running!");
      } else {
        console.log("Server running on port 3000");
      }
    });
  })
  .catch((err) => {
    console.log("MONGO DB CONNECTION ERROR");
  });
