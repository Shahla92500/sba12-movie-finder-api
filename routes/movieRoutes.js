const express = require("express");
const { 
    getAllMovies, 
    getMovieById, 
    getSearchedMovies 
} = require("../controllers/movieController");
// Router
const movieRouter = express.Router();

 // GET /movie/
movieRouter.get("/movies", getAllMovies);

 // GET /search/
movieRouter.get("/search", getSearchedMovies);

// * GET /movie/:id

movieRouter.get("/movies/:id", getMovieById);


module.exports = movieRouter;