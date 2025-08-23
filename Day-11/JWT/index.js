const express = require('express')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const User = require('./userModel')
const app = express()

app.use(express.json())

app.post('/login', async (req, res, next) => {
    const { email, password } = req.body
    let existingUser;
    try {
        existingUser = await User.findOne({email: email})
    } catch {
        const error = new Error('Oops! Something went wrong')
        return next(error)
    }
    if(!existingUser || existingUser.password != password){
        const error = new Error('Wrong details! Please check at once')
        return next(error)
    }
                                   
    let token;
    try {
        token = jwt.sign(
            {
                userId : existingUser.id,
                email: existingUser.email
            },
            "secretkeyappearshere",
            { expiresIn: "2h" }
        )
    } catch (error) {
        console.error('Oops! Something went wrong.')
        return next(error)
    }
    res.status(200).json({
        success: true,
        data: {
            userId: existingUser.id,
            email: existingUser.email,
            token: token
        }
    })
})

app.post('/signup', async (req, res, next) => {
    const { name, email, password } = req.body
    const newUser = User({name, email, password})

    try {
        await newUser.save()
    } catch (error) {
        console.error('Oops! Something went wrong.')
        return next(error)
    }
    let token;
    try {
        token = jwt.sign(
            {
                userId: newUser.id,
                email: newUser.email
            },
            "secretkeyappearshere",
            { expiresIn: "2h"}
        )
    } catch (error) {
        console.error('Oops! Something went wrong.')
    }

    res.status(201).json({success: true, data: {
        userId: newUser.id,
        email: newUser.email,
        token: token
    }})
})


mongoose.connect('mongodb://localhost:27017/user-db')
.then(() => app.listen(3000, () => {
    console.log(`Server listening on http://localhost:3000`)
}))
.catch((err) => console.error('Connection failed!!'))