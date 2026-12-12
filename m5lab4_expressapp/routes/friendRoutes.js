const express = require("express");
const router = express.Router();
const friendController = require("../controllers/friendController");

// TODO - #1: Add support to the 'filter' endpoint for a new query parameter 'letter' which filters friends by starting letter

// TODO - #2: Modify the 'info' route to only return the user-agent, content-type and accept header data

// TODO - #3: Modify the dynamic GET route to return a single friend object matching the dynamic 'id' request parameter

// TODO - #4: Complete the PUT route which will update data for an existing friend

// default endpoint, gets all friends
router.get("/", (req, res) => {
  friendController.getAllFriends(req, res);
});

// filter endpoint
router.get("/filter", (req, res) => {
  friendController.filterFriends(req, res);
});

// info endpoint (keep above /:id)
router.get("/info", (req, res) => {
  friendController.getInfo(req, res);
});

// dynamic id endpoint
router.get("/:id", (req, res) => {
  friendController.getFriendById(req, res);
});

// create a friend
router.post("/", (req, res) => {
  friendController.createFriend(req, res);
});

// update a friend
router.put("/:id", (req, res) => {
  friendController.updateFriend(req, res);
});

// delete a friend
router.delete("/:id", (req, res) => {
  friendController.deleteFriend(req, res);
});

module.exports = router;
