const express = require('express')
const mongoose = require('mongoose')
const validator = require('./validator')
const app = express()

app.use(express.json())

mongoose.connect('mongodb://localhost:27017/testdb')
.then(() => console.log('Connection successfull'))
.catch((err) => console.error('Connection failed!'))

app.post('/signup', validator , (req, res) => {
    res.send('Successfully signed up.')
})

app.listen(3000, ()=>{
    console.log(`Server listening on http://localhost:3000`)
})