require('dotenv').config()
const express = require('express')
const app = express()

const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/github', (req, res) => {
  res.send('Hi there! my GitHub profile is: https://github.com/ItsYash40')
})

app.get('/login', (req, res) => {
  res.send('Hi there! Please log in to your account. <h1>Login</h1>')
})

app.get('/youtube', (req,res)=>{
  res.send('<h2>Hi, this is my youtube , like </h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
