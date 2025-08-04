const express = require('express')
const app = express()
const PORT = 9001
const db = require('./queries')

const path = require('path')

//Creating middleware 
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//host react app as static 
app.use(express.static(path.resolve(__dirname, '../client/build')))

//create a route
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client/build', 'index.html'))  
})

//CRUD Methods 
app.get('/links', db.getLinks)
app.post('/new', db.createLink)

//starting express on PORT
app.listen(PORT, () => {
    console.log(`The app is running on port ${PORT}`);
})