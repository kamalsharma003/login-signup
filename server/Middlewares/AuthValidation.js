// const joi = require('joi')
// const signupValidation = (req, res, next) =>{
//     const schema = joi.object({
//         name:joi.string().min(3).max(100).required(),
//          email:joi.string().min().max().required(),
//           password:joi.string().min(4).max(100).required()
//     });
//     const {error} = schema.validate(req.body)
//     if (error) {
//         return res.status(400)
//         .json({massege:"bad request", error})
//     }
//     next()
// }


// const loginpValidation = (req, res, next) =>{
//     const schema = joi.object({
       
//          email:joi.string().min().max().required(),
//           password:joi.string().min(4).max(100).required()
//     });
//     const {error} = schema.validate(req.body)
//     if (error) {
//         return res.status(400)
//         .json({massege:"bad request", error})
//     }
//     next();
// }
// module.exports ={
//     signupValidation, 
//     loginpValidation
// }

const Joi = require('joi');

const signupValidation = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: 'Bad Request',
            success: false,
            error: error.details[0].message
        });
    }

    next();
};

const loginValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: 'Bad Request',
            success: false,
            error: error.details[0].message
        });
    }

    next();
};

module.exports = {
    signupValidation,
    loginValidation
};