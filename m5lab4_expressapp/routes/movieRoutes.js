const express = require("express");
const router = express.Router();
const movies = require("../models/movies");

// GET all movies
router.get("/", (req, res) => {
  res.json(movies);
});

// GET one movie by id
router.get("/:id", (req, res) => {
  let movieId = req.params.id;
  let movie = movies.find((m) => m.id == movieId);

  if (movie) {
    res.status(200).json(movie);
  } else {
    res.status(404).json({ error: "Movie not found" });
  }
});

// POST a new movie
router.post("/", (req, res) => {
  let newMovie = req.body;

  // validation: a movie must have a title and year
  if (!newMovie.title || !newMovie.year) {
    return res
      .status(400)
      .json({ error: "Movie must contain a title and year" });
  }

  // generate an id if one wasn't sent
  if (!newMovie.id) {
    newMovie.id = movies.length + 1;
  }

  movies.push(newMovie);
  res.status(200).json(newMovie);
});

// PUT: update an existing movie
router.put("/:id", (req, res) => {
  let movieId = req.params.id;
  let updates = req.body;

  let movieIndex = movies.findIndex((m) => m.id == movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // keep the old fields, overwrite what was sent, and lock the id
  movies[movieIndex] = {
    ...movies[movieIndex],
    ...updates,
    id: movies[movieIndex].id,
  };

  res.status(200).json(movies[movieIndex]);
});

// DELETE a movie by id
router.delete("/:id", (req, res) => {
  let movieId = req.params.id;

  let movieIndex = movies.findIndex((m) => m.id == movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ error: "Movie not found" });
  }

  let deletedMovie = movies.splice(movieIndex, 1)[0];

  res.json({
    result: "Deleted movie with ID " + movieId,
    data: deletedMovie,
  });
});

module.exports = router;
