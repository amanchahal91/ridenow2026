import dotenv from 'dotenv';
dotenv.config({ path: './backend/.env' });

import express from "express";
import mongoose from "mongoose";
import userRoute from "./routes/userRoute.js";
import authRoute from "./routes/authRoute.js";
import adminRoute from './routes/adminRoute.js';
import vendorRoute from './routes/venderRoute.js';
import cors from 'cors';
import cookieParser from "cookie-parser";

const App = express();

// ✅ CORS
App.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  credentials: true
}));

App.use(express.json());
App.use(cookieParser());

// ✅ ROUTES REGISTERED
App.use("/api/auth", authRoute);
App.use("/api/user", userRoute);
App.use("/api/admin", adminRoute);
App.use("/api/vendor", vendorRoute);

// ✅ Error handler
App.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";
  res.status(statusCode).json({ success: false, message });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connected"))
  .catch((error) => console.error(error));

App.listen(4000, () => {
  console.log("server listening on port 4000!");
});