const express = require('express')
const router = express.Router()
const validator = require('../validator')
const multer = require("multer");
const upload = multer({ dest: "uploads/" })
const { add , view , update, deleted, search, sort, count, count_all , exported, imported} = require('../Controllers/studController') 

router.route('/add').post(validator, add)                           
router.route('/').get(view)                             
router.route('/update/:student_name').patch(update)     
router.route('/delete/:student_name').delete(deleted)   
router.route('/search/:student_name').get(search)  
router.route('/sort').get(sort)                     
router.route('/count/:student_course').get(count)  
router.route('/count-all').get(count_all)    
router.route('/export').get(exported)       
router.route('/import').post(upload.single("students_test"), imported)

module.exports = router
