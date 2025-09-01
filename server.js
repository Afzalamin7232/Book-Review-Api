require('dotenv').config();
const app=require('./app');
const dbConnect = require('./db/db');
const PORT=3000;

app.listen(PORT,()=>{
    dbConnect()
    console.log(`Server is running on ${PORT}`)
});
