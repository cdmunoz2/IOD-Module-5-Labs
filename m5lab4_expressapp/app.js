const express = require("express");
const friendRoutes = require("./routes/friendRoutes");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

// parse requests of content-type - application/json (needed for POST and PUT requests using req.body)
app.use(express.json());

app.use("/", express.static("public"));
app.use("/friends", friendRoutes);
app.use("/movies", movieRoutes);

module.exports = app;
