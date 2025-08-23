const Joi = require('joi')
 
function validator(req, res, next) {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().alphanum().min(8).required()
    })
    const {error} = schema.validate(req.body, {abortEarly: false})
        if(error){
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.details.map(err => err.message)
            })
        }
    next()
 
}
module.exports = validator