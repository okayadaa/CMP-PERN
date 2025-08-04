//connecting to postgres using node-postgres package
const POOL = require('pg').Pool

const pool = new POOL({
    user: 'me',
    host: 'localhost',
    database: 'cmpfavlinks',
    password: 'password',
    port: 5432,
})

//Create functions that will be our request handlers

//Create a new link in the database
const createLink = (req, res) => {
    const name = req.body.name
    const URL = req.body.URL

    pool.query('INSERT INTO links (name, URL) VALUES ($1, $2)', [name, URL], (error, results) => {
        if(error){
            throw error;
        }
        res.status(201).send(`Link added with ID: ${results.insertId}`)
    })
}

//Read all the data from the database
const getLinks = (req, res) => {
    pool.query('SELECT * FROM links ORDER BY id ASC', (error, results) => {
        if(error){
            throw error;
        }
        res.status(200).json(results.rows)
    })
}

//Update a link in the database

//Delete a link in the database 

module.exports = {
    getLinks,
    createLink,
}
