const express=require('express')
require('dotenv').config()
const passport=require('passport')
const cookieParser=require('cookie-parser')
const bodyParser=require('body-parser')
const ejs=require('ejs')
const expressSession=require('express-session')
const connectoDB=require('./db.js')
const User=require('./model.js')

// creates an express application
const app=express()
// invokes actual connection url
connectoDB()

// app.get('/',(req,res,next)=>{
//     res.send('server running successfully');
//     // next();
// });

// adds session management using express-session

app.use(
    session({
        secret:process.env.SECRET_SESSION,
        resave:false, // prevents re-saving session, if not changes happened
        saveUninitialized:false // Stops the server from creating and saving a blank session
    })
)

// initiate middlewares
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(passport.initialize());
app.use(passport.session());
app.set("view engine", "ejs");

// Serialize and deserialize user objects to maintain user sessions
passport.serializeUser((user,done)=> done(null,user.id));
passport.deserializeUser(
    (id,done)=>{
        User.findById(id, (err, user) => done(err, user));
    }
);

// Use the routes
app.use("/api/", controllers); // Path to your authentication routes file
app.use("/", routes);

const port=4000
app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
    console.log("Server running on port 4000");
});