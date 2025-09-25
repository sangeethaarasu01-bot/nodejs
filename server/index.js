const express = require('express');
require('dotenv').config();
const userRoutes = require('../routes/userRoutes');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/users/add', userRoutes);
app.use('/api/users/:id', userRoutes);

app.get('/', (req,res) => {
    res.send('Hello world from Express');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('Server Running at http://localhost:${process.env.PORT}/');
})