const request = require("supertest");
const axios = require("axios");
const app = require("./app");

// replace the real axios.get with a fake one, so the tests
// don't depend on the internet or the Fake Store being up
jest.mock("axios");

const { productCache } = require("./controllers/productController");

// start every test with an empty cache
beforeEach(() => {
  productCache.clear();
  axios.get.mockClear();
});

describe("Product Routes", () => {
  test("GET /products twice => only fetches once (cache)", async () => {
    axios.get.mockResolvedValue({ data: [{ id: 1, title: "Cached item" }] });

    await request(app).get("/products").expect(200);
    await request(app).get("/products").expect(200);

    expect(axios.get).toHaveBeenCalledTimes(1);
  });

  test("GET /products => returns the product list", () => {
    const fakeProducts = [
      { id: 1, title: "Test Shirt", price: 10, category: "men's clothing" },
      { id: 2, title: "Test Ring", price: 99, category: "jewelery" },
    ];
    axios.get.mockResolvedValue({ data: fakeProducts });

    return request(app)
      .get("/products")
      .expect("Content-Type", /json/)
      .expect(200)
      .then((response) => {
        expect(response.body).toEqual(fakeProducts);
      });
  });

  test("GET /products => 500 when the Fake Store fails", () => {
    axios.get.mockRejectedValue(new Error("Network down"));

    return request(app)
      .get("/products")
      .expect(500)
      .then((response) => {
        expect(response.body).toEqual({ error: "Could not fetch products" });
      });
  });

  test("GET / => serves the front-end page", () => {
    return request(app).get("/").expect(200).expect("Content-Type", /html/);
  });
});
