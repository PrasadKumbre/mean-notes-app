const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true  // important for sessions
}));
app.use(express.json());

// Session setup
app.use(session({
    secret: 'my_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/mean-app')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB error:', err));

// Auth routes (no protection needed)
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);

// Notes routes (protected)
const authMiddleware = require('./middleware/auth');
const notesRouter = require('./routes/notes');

app.use('/api/notes', authMiddleware, notesRouter);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});