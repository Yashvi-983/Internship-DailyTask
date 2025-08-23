const mongoose = require("mongoose")
 
const ModuleSchema = new mongoose.Schema ({
    module_name:{type:String , required:true, unique:true}
})
 
module.exports = mongoose.model("Module",ModuleSchema)