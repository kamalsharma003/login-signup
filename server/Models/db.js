// const mongoose = require('mongoose');
// const mongo_url = process.env.MONGO_CONN;

// mongoose.connect(mongo_url)
// .then( () =>{
//     console.log('mongoDB connected...')
// }).catch((err) => {
//     console.log('mongoDB Connection Error:', err)
// })
//   const mongoose = require('mongoose');

// const mongo_url = process.env.MONGO_CONN;
// console.log("Mongo URL:", mongo_url);

// mongoose.connect(mongo_url)
// .then(() => {
//     console.log('MongoDB connected...');
// })
// .catch((err) => {
//     console.log('MongoDB Connection Error:', err);
// });

const mongoose = require('mongoose');

const mongoURL = process.env.MONGO_CONN;

mongoose
    .connect(mongoURL)
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch((err) => {
        console.error('MongoDB Connection Error:', err);
    });