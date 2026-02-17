const express = require('express')
const cors = require('cors')
const ejs = require('ejs')
const app = express() 
require('./config/database')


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

app.get("/login", (req, res)=>{
    res.render("login")
})

app.get("/profile", (req, res)=>{
    res.render("profile")
})

app.get("/logout", (req, res)=>{
    res.render("logout")
})




module.exports = app;