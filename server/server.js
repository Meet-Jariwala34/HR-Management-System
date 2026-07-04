require('dotenv').config();
const app = require('./app');
const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`The Server is listening on PORT : ${PORT} 🛫`);
});