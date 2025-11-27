
//require and configure dotenv at the very top.
const dotenv = require('dotenv')
dotenv.config();

//set up your Express application instance.
const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;
console.log(process.env.PORT);

const morgan = require('morgan')
//Middleware
app.use(morgan('dev')); //logger

app.use(express.json()); //body parser

//here Import the routes from ./routes/movieRoutes.js.
const movieRoutes = require('./routes/movieRoutes');
app.use('/api', movieRoutes);

// Use this route to setup the API documentation
app.get('/', (req, res) =>{
    res.send('Welcome')
});

app.listen(PORT, ()=>{
    console.log(`server running ate port : ${PORT}`)
})

