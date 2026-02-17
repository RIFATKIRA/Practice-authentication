
const app = require('./app')
require("dotenv").config()
const data = require('./config/database')

const PORT = process.env.PORT || 4000
const HOST = process.env.HOSTNAME || 'localhost'

app.listen(PORT, ()=>{
    console.log(`the server is running at http://${HOST}:${PORT}`)
})