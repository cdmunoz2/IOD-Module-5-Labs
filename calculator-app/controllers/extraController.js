const randomNumber = (req, res) => {
  let max = parseInt(req.query.max);
  let min = req.query.min ? parseInt(req.query.min) : 0;
  let result = Math.floor(Math.random() * (max - min + 1)) + min;
  res.status(200);
  res.json({ result: result });
};

module.exports = {
  randomNumber,
};
