// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/farmDirect', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// User model
const UserSchema = new mongoose.Schema({
    username: String,
    password: String
});
const User = mongoose.model('User', UserSchema);

// Routes
// User registration
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    const newUser = new User({ username, password });
    await newUser.save();
    res.json({ message: 'User registered successfully' });
});

// User login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });
    if (!user) return res.status(401).send('Invalid credentials');

    const token = jwt.sign({ id: user._id }, 'your_jwt_secret');
    res.json({ token });
});

// Vegetable API endpoints
app.get('/api/vegetables', (req, res) => {
    // Fetch vegetables logic here
    res.json({ message: 'List of vegetables' });
});

// Payment integration (dummy implementation)
app.post('/api/payment', (req, res) => {
    const { amount, method } = req.body;
    // Perform payment logic here
    res.json({ message: 'Payment processed', amount, method });
});

// AI prediction endpoint
app.post('/api/predict', (req, res) => {
    const { features } = req.body;
    // Perform AI prediction logic here
    res.json({ prediction: 'Predicted value based on features' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});