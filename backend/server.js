const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Дозволяємо фронтенду робити запити
app.use(cors());
app.use(express.json());

// Простий маршрут
app.get("/api/message", (req, res) => {
  res.json({ message: "Привіт з бекенду! 🖥️" });
});

app.listen(PORT, () => {
  console.log(`Сервер працює на http://localhost:${PORT}`);
});
