const express = require('express')
const router = express.Router()
const {seeder, createUsers, login} = require('../Controllers/seeder')

router.route('/super-admin').post(seeder)
router.route('/users').post(createUsers)
router.route('/login').post(login)

module.exports = router