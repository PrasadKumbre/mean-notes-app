module.exports = (req, res, next) => {
    if (req.session && req.session.user) {
        next(); // user is logged in, continue
    } else {
        res.status(401).json({ message: 'Unauthorized. Please login.' });
    }
};