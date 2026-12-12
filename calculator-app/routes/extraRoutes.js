const express = require("express");
const extraController = require("../controllers/extraController");
const router = express.Router();

router.get("/random", (req, res) => {
  extraController.randomNumber(req, res);
});

module.exports = router;

