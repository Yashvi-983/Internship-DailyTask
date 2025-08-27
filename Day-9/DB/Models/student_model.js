const { Timestamp, ObjectId } = require('mongodb')
const mongoose = require('mongoose')
// const country = require('../Models/country')

const studentSchema = new mongoose.Schema({
    student_name:{type: String, required: true},
    email:{type: String},
    phone:{type: String, required: true, unique: true},
    country:{type: mongoose.Schema.Types.ObjectId, ref:'country-table'},
    state: {type: mongoose.Schema.Types.ObjectId, ref:'state-table'},
    city:{type: mongoose.Schema.Types.ObjectId, ref:'city-table'},
    student_age:{type: Number},
    course: {type: mongoose.Schema.Types.ObjectId, ref:'course-table'}
} , {timestamps: true})

const student = mongoose.model('Student-table', studentSchema)
module.exports = student