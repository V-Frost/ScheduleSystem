import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Простий тестовий маршрут
app.get("/", (req, res) => {
  res.send("Backend працює! ✅");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
