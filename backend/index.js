import express from "express";
import path from "path";
import characterRouter from "./routes/characterRoute.js";
const app = express();
app.use(express.json());
app.listen(3001, () => console.log("Server is running at port 3001"));

app.use("/api/character", characterRouter);
const __dirname = path.resolve();
app.use(express.static(path.join(__dirname, "/client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "build", "index.html"));
});
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
