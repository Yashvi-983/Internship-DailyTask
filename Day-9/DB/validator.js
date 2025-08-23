const Joi = require("joi");

const validator = (req, res, next) => {
  const schema = Joi.object({
    student_name: Joi.string().min(2).max(50).required(),
    email: Joi.string(),
    phone: Joi.string().required(),
    country_name: Joi.string().required(),
    state_name: Joi.string().required(),
    city_name: Joi.string().required(),
    student_age: Joi.number().integer().max(45).min(18),
    course_name: Joi.string().required() 
})

  const { error } = schema.validate(req.body, { abortEarly: false })

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.details.map(error => error.message) // extract readable messages
    })
  }

  next()
}

module.exports = validator