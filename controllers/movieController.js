const axios = require('axios'); // 1. Import axios
const baseURL = "https://api.tvmaze.com"

function getAllMovies(req, res) {
  res.send("Sending all movies...");
}
async function getMovieById(req, res) {
  const id = req.params.id;
  try {
    const response = await axios.get(`${baseURL}/shows/${id}` )
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "Error fetching movie details" }); 
  }
}

async function getSearchedMovies(req, res) {
  try {
    const title = req.query.title
    if (!title) {
      return res
        .status(400)
        .json({ error: "Title query parameter is required" });
    }
    
    const url = `${baseURL}/search/shows?q=${encodeURIComponent(title)}`;

    const response = await axios.get(url);

    res.json(response.data)

  } catch (error) {
   console.error("Error in getSearchedMovies:");
    console.error("Message:", error.message);
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
    }
  }
}
module.exports = {
  getAllMovies,
  getMovieById,
  getSearchedMovies,
};

