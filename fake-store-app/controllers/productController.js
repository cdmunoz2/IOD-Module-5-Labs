const axios = require("axios");
const Cache = require("../libraries/Cache");

// one cache for the whole server, keeps products for 60 seconds
const productCache = new Cache(60000);

const getAllProducts = (req, res) => {
  // 1. if we have fresh saved data, send it without calling the Fake Store
  const cached = productCache.get();
  if (cached) {
    console.log("Serving products from cache");
    return res.status(200).json(cached);
  }

  // 2. otherwise fetch it, save a copy, then send it
  axios
    .get("https://fakestoreapi.com/products")
    .then((response) => {
      console.log("Fetched products from the Fake Store");
      productCache.set(response.data);
      res.status(200).json(response.data);
    })
    .catch((error) => {
      console.log(error.message);
      res.status(500).json({ error: "Could not fetch products" });
    });
};

module.exports = {
  getAllProducts,
  productCache,
};
