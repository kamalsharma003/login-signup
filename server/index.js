// const express = require("express");
// const app = express();
// require('dotenv').config();
// require('./Modals/db');
// const dns = require('dns');
// dns.setServers(['8.8.8.8', '1.1.1.1']);

// const PORT= process.env.PORT || 8080;

// app.get("/ping", (req, res) => {
//   res.send("pong");
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on ${PORT}`);
// });
// const dns = require('dns');
// dns.setServers(['8.8.8.8', '1.1.1.1']);

// const express = require("express");
// const app = express();
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const AuthRouter = require('/Router/AuthRouter')
// const ProductRouter = require('./Routes/productRouter')
// require('dotenv').config();
// require('./Modals/db'); 

// const PORT = process.env.PORT || 8080; 

// app.get("/ping", (req, res) => {
//   res.send("pong");
// });

// app.use(bodyParser.json());
// app.use(cors());
// app.use('/auth', AuthRouter);
// app.use('/products', ProductRouter);


// app.listen(PORT, () => {
//   console.log(`Server is running on ${PORT}`);
// });
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1'])
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

require('./Models/db');

const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');

const app = express();

const PORT = process.env.PORT || 8080;

// Middlewares
app.use(bodyParser.json());
app.use(cors());

// Test Route
app.get('/ping', (req, res) => {
    res.send('pong');
});

// Routes
app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});