// const jwt = require('jsonwebtoken');
// const ensureAuthenticated = req.headers['authorization'];
// if (auth) {
//     return res.status(403)
//     .json({message: 'unauthorized, JWT token is require'});

// }
// try {
//     const decoded = jwt.verify(auth, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
// } catch (err) {
//     return res.status(403)
//     .json({message:'unauthorized, JWT token wrong of expired'});

// }
// module.exports = ensureAuthenticated;

const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res, next) => {
    const auth = req.headers['authorization'];

    if (!auth) {
        return res.status(403).json({
            message: 'Unauthorized, JWT token is required.'
        });
    }

    try {
        const decoded = jwt.verify(auth, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({
            message: 'Unauthorized, JWT token is invalid or expired.'
        });
    }
};

module.exports = ensureAuthenticated;