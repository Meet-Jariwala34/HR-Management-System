const express = require('express');
const app = express();
const cors = require('cors');
const login = require('./routes/auth.route');
const user = require('./routes/user.route');
const attendance = require('./routes/attandance.route')

app.use(express.json());
app.use(cors());

app.use('/account', login);
app.use('/api/user', user);
app.use('/api/attendance',attendance );

app.get('/', (req,res)=>{
    app.send("Hello World");
})

module.exports = app;
