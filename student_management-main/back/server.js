const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./student.model');

const app = express();
const uri = "mongodb+srv://thanujavagu:Thanu2004@cluster0.jhc9n.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Middleware
app.use(express.json());
app.use(cors()); // Allow cross-origin requests

// Connect to MongoDB
const connectToDB = async () => {
  try {
    await mongoose.connect(uri, {});
    console.log("✅ Connected to DB");
  } catch (e) {
    console.error(" Error connecting to DB:", e);
  }
};

connectToDB();

// Create Student
app.post('/api/students', async (req, res) => {
  const { name, age, regdNo } = req.body;
  try {
    const newStudent = await Student.create({ name, age, regdNo });
    return res.status(201).json(newStudent);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
app.get('/favicon.ico', (req, res) => res.status(204));


// Get All Students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find({});
    return res.json(students);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Get Single Student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    return res.json(student);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Update Student by ID
app.put('/api/students/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
    return res.json(updatedStudent);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Delete Student by ID
app.delete('/api/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
    return res.json({ message: "Student deleted successfully" });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
