const express = require('express');
const router = express.Router();

// Hardcoded user
const USERS = [
    { id: 1, username: 'test', password: 'test' }
];

// POST /api/auth/login
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    const user = USERS.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }

    // Save user in session
    req.session.user = { id: user.id, username: user.username };
    res.json({ message: 'Login successful', username: user.username });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: 'Logout failed' });
        res.json({ message: 'Logged out successfully' });
    });
});

module.exports = router;