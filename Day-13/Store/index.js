import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
dotenv.config()
import express, { json } from 'express'
import { connect } from 'mongoose'
import router from './Routes/routes.js'
const app = express()

app.use(json())
app.use(cookieParser())
app.use('/store', router)

connect(process.env.MONGODB_URI)
.then(()=> console.log('Connection successfull'))
.catch((err) => console.error('Connection failed'))

app.listen(3000, ()=>{
    console.log(`Server listening on http://localhost:3000`)
})