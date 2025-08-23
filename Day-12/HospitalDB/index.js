const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const routes = require('./Routes/routes')
const mongoose = require('mongoose')
const app = express()

app.use(express.json())    
app.use('/hospital', routes)

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Connection successful'))
.catch((err) => console.error('Connection Failed!!'))

app.listen(3000, ()=> {
    console.log(`Server listening on http://localhost:3000`)
})
