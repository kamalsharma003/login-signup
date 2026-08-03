// const bcrypt  = require('bcrypt');
// const UserModal = require("../Modals/User");
// const signup = async (req, res) => {
//     try {
//         const {name, email, password} = req.body;
//         const user = await UserModal.findOne({email});
//         if(user) {
//             return res.status(409)
//             .json({message:'User is already exist, you can login', success:false});
//         }
//         const userModal = new UserModal({name, email,password});
//         userModal.password = await bcrypt.hash(password, 10);
//         await userModal.save();
//         res.status(201)
//         .json({
//             message: "Signup successfully",
//             success: true
//         })
//     } catch (err) {
//         res.status(500)
//         .json({
//             message: "Internal server error",
//             success: true
//         })
//     }
// }

// const login = async (req, res) => {
//     try {
//         const { email, password} = req.body;
//         const user = await UserModal.findOne({email});
//         const errorMsg = 'Auth failed email or password is wrong'
//         if(user) {
//             return res.status(403)
//             .json({message: errorMsg, success:false});
//         }
//         const isPassEqual = await bcrypt.compare(password, user.password);
//         if(isPassEqual) {
//             return res.status(403)
//             .json({message: errorMsg, success:false});
//         }
//         const jwtToken = jwt.sign(
//             {email: user.email, _id: use._id},
//             process.env.JWT_SECRET,
//             {expiresIn:'24h'}
//         )
//         res.status(200)
//         .json({
//             message: "login success",
//             success: true,
//             email,
//             name: user.name
//         })
//     } catch (err) {
//         res.status(500)
//         .json({
//             message: "Internal server error",
//             success: true
//         })
//     }
// }
// module.exports = {
//     signup,
//     login
// }

const UserModel = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await UserModel.findOne({ email });

        if (user) {
            return res.status(409).json({
                message: 'User already exists. Please login.',
                success: false
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: 'Signup successful',
            success: true
        });

    } catch (err) {
        res.status(500).json({
            message: 'Internal Server Error',
            success: false
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(403).json({
                message: 'Auth failed. Email or password is incorrect.',
                success: false
            });
        }

        const isPassEqual = await bcrypt.compare(password, user.password);

        if (!isPassEqual) {
            return res.status(403).json({
                message: 'Auth failed. Email or password is incorrect.',
                success: false
            });
        }

        const jwtToken = jwt.sign(
            {
                email: user.email,
                _id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        );

        res.status(200).json({
            message: 'Login successful',
            success: true,
            jwtToken,
            email: user.email,
            name: user.name
        });

    } catch (err) {
        res.status(500).json({
            message: 'Internal Server Error',
            success: false
        });
    }
};

module.exports = {
    signup,
    login
};