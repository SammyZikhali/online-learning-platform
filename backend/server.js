const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "skillbridge",
    password: "sammy29",
    port: 5432
});

// Get all courses
app.get("/courses", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM courses");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Get single course with lessons
app.get("/courses/:id", async (req, res) => {
    try {
        const courseId = req.params.id;

        const course = await pool.query(
            "SELECT * FROM courses WHERE id = $1",
            [courseId]
        );

        const lessons = await pool.query(
            "SELECT * FROM lessons WHERE course_id = $1",
            [courseId]
        );

        res.json({
            ...course.rows[0],
            lessons: lessons.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});