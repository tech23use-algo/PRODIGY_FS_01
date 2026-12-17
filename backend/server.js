const express = require('express');

const app = express();

app.use(express.json());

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

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
