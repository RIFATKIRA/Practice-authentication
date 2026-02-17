const express = require('express')
const cors = require('cors')
const ejs = require('ejs')
const app = express() 
require('./config/database')
const User = require('./models/user_model')
require('dotenv').config()
require('./config/passport')
const MongoStore = require('connect-mongo').default

const bcrypt = require('bcrypt');
const saltRounds = 10;

const session = require('express-session')
const passport = require('passport')

app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  store:MongoStore.create({
    mongoUrl: process.env.MONGODB_URL
  }),
  collectionName: 'sessions',
  //cookie: { secure: true }
}))

app.use(passport.initialize())
app.use(passport.session())

app.set("view engine", "ejs")
app.use(cors())
app.use(express.urlencoded({extended : true}))
app.use(express.json())

app.get("/", (req, res)=>{
    res.render("index")
})

app.get("/register", (req, res)=>{
    res.render("register")
})

app.post('/register', async (req, res)=>{
    try{
        const user = await User.findOne({
        username:req.body.username
            
        })
        console.log(user)
        if(user){
            return res.status(400).send("User already exists")
        }
        else{

            bcrypt.hash(req.body.password, saltRounds, async function(err, hash) {
                const newuser = new User({
                username:req.body.username,
                password:hash
            })
            await newuser.save()
            res.status(201).redirect("/login")
            });
        }
        res.status(200).send("User registered successfully")
    }catch(error){
        res.status(500).send(error.message)
    }
})

app.get("/login", (req, res)=>{
    res.render("login")
})

app.post('/login', 
  passport.authenticate('local', { failureRedirect: '/login' ,successRedirect: '/profile'}),
 );

app.get("/profile", (req, res)=>{
    if(req.isAuthenticated()){
      res.render("profile", {user:req.user})
    }
    else{
      res.redirect("/login")
    }
})

app.get("/logout", (req, res)=>{
    try{
        req.logout(function(err) {
            if (err) { return next(err); }
            res.redirect('/');
          })
        }
    catch(error){
        res.status(500).send(error.message)}
})




module.exports = app;