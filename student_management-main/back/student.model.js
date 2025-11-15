const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    regdNo: { type: String, required: true, unique: true }
}, { collection: 'students' });

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
