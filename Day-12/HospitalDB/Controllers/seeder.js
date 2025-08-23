require('dotenv').config()
const User = require('../Models/User')
const Role = require('../Models/Role')
const Module = require('../Models/Module')
const bcrypt = require('bcrypt')

const seeder = async (req, res) => {
    try {                                                                                   
        const superadmin = await User.find({})                          
        if (superadmin) {
            const moduleArr = ['User Management', 'Patient Records', 'Appointments', 'Reports & Analytics']
            const moduleDocs = await Module.insertMany(moduleArr.map(module_name => ({ module_name })))
            const moduleId = moduleDocs.map(doc => doc._id)

            const roleId = await Role.create({
                name: "Super Admin",
                modules: moduleId
            })

            const newSuperAdmin = await User.create({
                name: "Super Admin",
                email: process.env.SUPER_ADMIN_EMAIL,
                password: process.env.SUPER_ADMIN_PASSWORD,
                role: roleId._id
            })

            const usercreate = await User.findById(newSuperAdmin._id)
                .populate({ path: "role", select: "name" })

            if (!usercreate) {
                return res.json({
                    message: "error to send user data! failed to create super admin"
                })
            }
            return res.json({
                message: usercreate
            })

        } else {
            return res.json({
                messgae: "super admin already exist"
            })
        }
    } catch (error) {
        return res.json({
            message: error
        })
    }
}

const createUsers = async (req, res) => {

    try {
        const existSuperAdmin = await User.findOne({name: "Super Admin"})
        if(!existSuperAdmin){
            return res.json({message: "Super Admin not found!"})
        }

        const {name, email, password, role} = req.body 

        if(role == "Doctor"){
            const patientRecord = await Module.findOne({module_name: "Patient Records"})
            const appointment = await Module.findOne({module_name: "Appointments"})

            const roleId = await Role.create({
                name: "Doctor",
                modules: [patientRecord._id, appointment._id]
            })                                                                                                                                                           

            const doctor = await User.insertOne({  
                name, email, password,role: roleId                                     
            })
            return res.json({message: doctor})                      
        } 
        else if(role == 'Patient'){
            const patientRecord = await Module.findOne({module_name: "Patient Records"})

            const roleId = await Role.create({
                name: "Patient",
                modules: [patientRecord._id]
            })                                                                                                                                                           

            const patient = await User.insertOne({ 
                name, email, password ,role: roleId                                     
            })
            return res.json({message: patient})  
        }
        else if(role == 'Admin'){
            const usermanagement = await Module.findOne({module_name: "User Management"})
            const patientRecord = await Module.findOne({module_name: "Patient Records"})
            const appointment = await Module.findOne({module_name: "Appointments"})
            const reports = await Module.findOne({module_name: 'Reports & Analytics'})

            const roleId = await Role.create({
                name: "Admin",
                modules: [patientRecord._id, appointment._id, usermanagement._id, reports._id]
            })                                                                                                                                                           

            const admin = await User.insertOne({ 
                name, email, password,role: roleId                                     
            })
            return res.json({message: admin}) 
        }

        else {
            return res.json({message: "Error"})
        }

    } catch (error) {
        return res.json({ message: error })
    }
}                                                                                         


const login = async (req, res)=>{                                                                  
    try {
        const { name, password} = req.body
        const finduser = await User.findOne({ name: name , password: password})
        if(!finduser){
            return res.status(400).json({message:'Invalid Credentials!!'})
        } else {
            const user = await User.aggregate([
            {
                $match: { name : name}
            },                                                                                                                 
            {
                $lookup: {
                    from:"roles",
                    localField:"role",
                    foreignField:"_id",
                    as:"Role_details",
                    pipeline:[
                        {
                            $lookup:{
                                from:"modules",
                                localField:"modules",
                                foreignField:"_id",
                                as:"Module_details"
                            },},
                            {
                                $project:{
                                    module_name:1,
                                    modules:1,
                                    Module_details:{module_name:1}
                                }
                            }
                    ]                                                                    
                }
            },{
                $project:{
                    name:1,
                    Role_details:1,
                    email:1
                }
            }
        ])
       
        return res.json({message:user})
        }

    } catch (error) {
        res.status(500).json({message:'Error logging in'})
    }
}

module.exports = { seeder, createUsers, login }                                                            
                                                                                                                      