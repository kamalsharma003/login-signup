// const mongoose = require('mongoose');
// const Schema = mongoose.Schema

// const UserSchema = new Schema({
//     name: {
//         type: string, 
//         required: true,
//     },
//       email: {
//         type: string, 
//         required: true,
//         uniqe: true,
//     },
//       password: {
//         type: string, 
//         required: true,
//     }

// });

// const UserModal = mongoose.modal('User', UserSchema)
// module.exports = UserModal;

const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;
    
