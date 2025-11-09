const express = require('express')

const app = express()
const dotenv = require('dotenv')
dotenv.config()
const PORT=process.env.PORT

app.get('/login',(req,res)=>{

    res.send("login successful")
})

app.get('/signup',(req,res)=>{

    res.send("signup successful")
})

app.listen(PORT, ()=>{

    console.log(`server is listening at port ${PORT}`)
})

//use express router to create route api , those api will be clean and readable


