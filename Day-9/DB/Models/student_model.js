const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    student_name: {
        type: String,
        required: true
    },
    student_age: {
        type: Number,
        required: true,
        min: 15,
        max: 40
    },
    student_course: {
        type: String,
        enum : ['CSE', 'CS', 'AI-ML', 'IT', 'CSE-DS'],
        required: true
    }
})

const student = mongoose.model('Student-table', studentSchema)
module.exports = student