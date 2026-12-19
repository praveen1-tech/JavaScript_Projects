const express=require('express')
const passport=require('passport')
const cookieParser=require('cookie-parser')
const bodyParser=require('body-parser')
const ejs=require('ejs')
const expressSession=require('express-session')
const connectoDB=require('./db.js')

const app=express()
connectoDB()
const port=4000
app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
    console.log("Server running on port 4000");
})

app.get('/',(req,res,next)=>{
    res.send('server running successfully');
    next();
});