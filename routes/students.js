// routes/students.js
const express = require("express");
const router = express.Router();

// temporary database
let students = [
    { id: 1, name: "John", course: "Computer Science" },
    { id: 2, name: "Mary", course: "Mathematics" }
];

// GET all students
router.get("/", (req, res) => {
    res.json(students);
});

// GET a single student
router.get("/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
});

// CREATE a new student
router.post("/", (req, res) => {
    const { name, course } = req.body;
    if (!name || !course) {
        return res.status(400).json({ message: "Name and course required" });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// UPDATE a student
router.put("/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, course } = req.body;
    if (name) student.name = name;
    if (course) student.course = course;

    res.json(student);
});

// DELETE a student
router.delete("/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: "Student deleted" });
});

module.exports = router;