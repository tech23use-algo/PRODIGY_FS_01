const dns = require('node:dns');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');
const cookieParser = require('cookie-parser');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}));
app.use(cookieParser());
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Authentication Backend is Running!');
});

app.post('/register', (req, res) => {

    const { fullName, email, password } = req.body;

    console.log(fullName);
    console.log(email);
    console.log(password);

    res.send('Registration request received!');

});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    }
    catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
