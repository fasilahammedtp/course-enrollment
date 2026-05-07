import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import studentRoutes from "./routes/studentRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();

connectDB();

const app=express();

app.use(express.json());

app.use("/students",studentRoutes)

app.use("/courses",courseRoutes)

app.use("/enrollments",enrollmentRoutes)

const PORT=process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});