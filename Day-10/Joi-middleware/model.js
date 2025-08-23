const mongoose = require('mongoose')

const schema = mongoose.Schema({
    email:{},
    password: {}
})

const user = mongoose.model('User', schema)
module.exports = user
