import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Підключення до Supabase
const supabaseUrl = 'https://yodnhhfngushigyerjcb.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Отримати всіх студентів
app.get("/api/Students", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Students")
      .select("*")
      .order('student_id', { ascending: true }); // сортування за id

    if (error) return res.status(500).json({ error: error.message });
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Додати студента
app.post("/api/Students", async (req, res) => {
  try {
    const { student_id, name, email } = req.body;

    console.log("Отримані дані для вставки:", { student_id, name, email });

    if (!student_id || !name || !email) {
      console.log("Помилка: не всі поля заповнені");
      return res.status(400).json({ error: "Всі поля обов'язкові" });
    }

    const insertData = [{ student_id, name, email }];
    console.log("Дані, що будуть вставлені в Supabase:", insertData);

    const { data, error } = await supabase
      .from("Students")
      .insert(insertData)
      .select();

    if (error) {
      console.error("Помилка при вставці в Supabase:", error);
      return res.status(500).json({ error: error.message });
    }

    console.log("Вставлено успішно:", data);
    res.status(201).json(data[0]);
  } catch (err) {
    console.error("Помилка на сервері:", err);
    res.status(500).json({ error: err.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
