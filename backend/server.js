const express = require("express")
const sqlite3 = require("sqlite3").verbose()
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())
const db = new sqlite3.Database("db.sqlite")
db.run(`CREATE TABLE IF NOT EXISTS tasks(
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
priority TEXT DEFAULT 'Medium',
isDone INTEGER DEFAULT 0,
createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)`)
app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM tasks", (err, rows) => {
        res.json(rows)
    })
})
app.post("/tasks", (req, res) => {
    const { title, priority } = req.body
    db.run(
        "INSERT INTO tasks(title,priority) VALUES(?,?)",
        [title, priority],
        function (err) {
            res.json({ id: this.lastID })
        })
})
app.put("/tasks/:id", (req, res) => {
    const { title } = req.body
    db.run(
        "UPDATE tasks SET title=? WHERE id=?",
        [title, req.params.id],
        () => {
            res.json({ message: "updated" })
        })
})
app.patch("/tasks/:id/status", (req, res) => {
    db.get(
        "SELECT isDone FROM tasks WHERE id=?",
        [req.params.id],
        (err, row) => {
            let newStatus = row.isDone ? 0 : 1
            db.run(
                "UPDATE tasks SET isDone=? WHERE id=?",
                [newStatus, req.params.id],
                () => res.json({ message: "toggled" })
            )
        })
})
app.delete("/tasks/:id", (req, res) => {
    db.run(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        () => {
            res.json({ message: "deleted" })
        })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})
