import express from "express";
import cors from "cors";
import connectDB from "./Config/Db.js";
import authRoutes from "./Routes/Auth.js";
import uploadRoutes from "./Routes/Upload.js";

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

/* Routes */
app.use("/auth", authRoutes);
app.use ('/files',uploadRoutes)

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Listening at http://localhost:${PORT}`);
});
