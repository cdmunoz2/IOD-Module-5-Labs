const request = require("supertest");
const app = require("./app");

describe("Friends Routes", () => {
  test("GET /friends => all friends", () => {
    return request(app)
      .get("/friends")
      .expect("Content-Type", /json/)
      .expect(200)
      .then((response) => {
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
      });
  });

  test("GET /friends/filter?letter=R => friends starting with R", () => {
    return request(app)
      .get("/friends/filter?letter=R")
      .expect(200)
      .then((response) => {
        response.body.forEach((friend) => {
          expect(friend.name.startsWith("R")).toBe(true);
        });
      });
  });

  test("GET /friends/filter?letter=abc => 400 error", () => {
    return request(app).get("/friends/filter?letter=abc").expect(400);
  });

  test("GET /friends/filter?letter=z => 404 when no matches", () => {
    return request(app).get("/friends/filter?letter=z").expect(404);
  });

  test("GET /friends/info => only the three headers", () => {
    return request(app)
      .get("/friends/info")
      .set("Content-Type", "application/json")
      .set("User-Agent", "jest-test")
      .set("Accept", "application/json")
      .expect(200)
      .then((response) => {
        expect(Object.keys(response.body).sort()).toEqual([
          "accept",
          "content-type",
          "user-agent",
        ]);
        expect(response.body["user-agent"]).toBe("jest-test");
      });
  });

  test("GET /friends/2 => a single friend", () => {
    return request(app)
      .get("/friends/2")
      .expect(200)
      .then((response) => {
        expect(response.body).toEqual({ id: 2, name: "Joey", gender: "male" });
      });
  });

  test("GET /friends/99 => 404 when not found", () => {
    return request(app)
      .get("/friends/99")
      .expect(404)
      .then((response) => {
        expect(response.body).toEqual({ error: "Friend not found" });
      });
  });
  test("POST /friends => creates a new friend", () => {
    return request(app)
      .post("/friends")
      .send({ name: "Gunther", gender: "male" })
      .expect(200)
      .then((response) => {
        expect(response.body.name).toBe("Gunther");
        expect(response.body.gender).toBe("male");
        expect(response.body.id).toBeDefined();
      });
  });

  test("POST /friends => 500 when name or gender is missing", () => {
    return request(app).post("/friends").send({ name: "NoGender" }).expect(500);
  });

  test("PUT /friends/1 => updates an existing friend", () => {
    return request(app)
      .put("/friends/1")
      .send({ id: 1, name: "Phoebe Buffay", gender: "female" })
      .expect(200)
      .then((response) => {
        expect(response.body.data.name).toBe("Phoebe Buffay");
      });
  });

  test("PUT /friends/99 => 404 when not found", () => {
    return request(app)
      .put("/friends/99")
      .send({ name: "Nobody", gender: "male" })
      .expect(404);
  });

  test("DELETE /friends/6 => deletes a friend", () => {
    return request(app)
      .delete("/friends/6")
      .expect(200)
      .then((response) => {
        expect(response.body.data.name).toBe("Rachael");
      });
  });

  test("DELETE /friends/99 => 404 when not found", () => {
    return request(app).delete("/friends/99").expect(404);
  });
});
