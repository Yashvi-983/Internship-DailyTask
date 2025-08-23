const mongoose = require('mongoose')
 
const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true
    }
},{timestamps :true})
 
module.exports = mongoose.model('course-table',courseSchema)