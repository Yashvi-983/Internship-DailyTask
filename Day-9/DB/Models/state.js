const { Timestamp, ObjectId } = require('mongodb')
const mongoose = require('mongoose')
const country = require('./country')

const stateSchema = new mongoose.Schema({
    name:{
        type: String,
    },
    country: {
        type: mongoose.Schema.Types.ObjectId, 
        ref:'country-table',
        required:true
    },
} , {timestamps: true})

module.exports = mongoose.model('state-table', stateSchema)
