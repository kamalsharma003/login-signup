// const {signup} = require('../Controler/AuthControler')
// const {signupValidation} = require('../Middleweres/AuthValidation')
// const router = require('express').Router;


// router.post('/login', loginValidation, login);
// router.post('/signup', signupValidation, signup
// );



// module.export= router;

const router = require('express').Router();

const { signup, login } = require('../Controllers/AuthController');
const {
    signupValidation,
    loginValidation
} = require('../Middlewares/AuthValidation');

router.post('/signup', signupValidation, signup);

router.post('/login', loginValidation, login);

module.exports = router;