const { Timestamp, ObjectId } = require('mongodb')
const mongoose = require('mongoose')
// const country = require('./country')

const citySchema = new mongoose.Schema({
    name:{
        type: String
    },
    state: {
        type: mongoose.Schema.Types.ObjectId, 
        ref:'state-table',
        required:true
    },
} , {timestamps: true})

module.exports = mongoose.model('city-table', citySchema)