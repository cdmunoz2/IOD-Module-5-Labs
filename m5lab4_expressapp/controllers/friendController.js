const friends = require("../models/friends");

// GET all friends
const getAllFriends = (req, res) => {
  res.json(friends);
};

// GET friends filtered by gender and/or starting letter
const filterFriends = (req, res) => {
  console.log(req.query);
  let filterGender = req.query.gender;
  let filterLetter = req.query.letter;
  let matchingFriends = [...friends];

  if (filterGender) {
    matchingFriends = matchingFriends.filter(
      (friend) => friend.gender == filterGender,
    );
  }

  if (filterLetter) {
    if (filterLetter.length !== 1 || !/[a-zA-Z]/.test(filterLetter)) {
      return res.status(400).json({ error: "letter must be a single letter" });
    }
    matchingFriends = matchingFriends.filter((friend) =>
      friend.name.toLowerCase().startsWith(filterLetter.toLowerCase()),
    );
  }

  if (matchingFriends.length > 0) {
    res.status(200).json(matchingFriends);
  } else {
    res.status(404).json({ error: "No friends matching the given filters" });
  }
};

// GET info about the request headers
const getInfo = (req, res) => {
  console.log(req.headers);

  res.json({
    "user-agent": req.headers["user-agent"],
    "content-type": req.headers["content-type"],
    accept: req.headers["accept"],
  });
};

// GET one friend by id
const getFriendById = (req, res) => {
  console.log(req.params);
  let friendId = req.params.id;

  let matchedFriend = friends.find((friend) => friend.id == friendId);

  if (matchedFriend) {
    res.status(200).json(matchedFriend);
  } else {
    res.status(404).json({ error: "Friend not found" });
  }
};

// POST a new friend
const createFriend = (req, res) => {
  let newFriend = req.body;
  console.log(newFriend);

  if (!newFriend.name || !newFriend.gender) {
    res
      .status(500)
      .json({ error: "Friend object must contain a name and gender" });
    return;
  } else if (!newFriend.id) {
    newFriend.id = friends.length + 1;
  }

  friends.push(newFriend);
  res.status(200).json(newFriend);
};

// PUT: replace an existing friend
const updateFriend = (req, res) => {
  let friendId = req.params.id;
  let updatedFriend = req.body;

  let friendIndex = friends.findIndex((friend) => friend.id == friendId);

  if (friendIndex === -1) {
    return res.status(404).json({ error: "Friend not found" });
  }

  friends[friendIndex] = {
    ...friends[friendIndex],
    ...updatedFriend,
    id: friends[friendIndex].id,
  };
  
  res.json({
    result: "Updated friend with ID " + friendId,
    data: updatedFriend,
  });
};

// DELETE a friend
const deleteFriend = (req, res) => {
  let friendId = req.params.id;

  let friendIndex = friends.findIndex((friend) => friend.id == friendId);

  if (friendIndex === -1) {
    return res.status(404).json({ error: "Friend not found" });
  }

  let deletedFriend = friends.splice(friendIndex, 1)[0];

  res.json({
    result: "Deleted friend with ID " + friendId,
    data: deletedFriend,
  });
};

module.exports = {
  getAllFriends,
  filterFriends,
  getInfo,
  getFriendById,
  createFriend,
  updateFriend,
  deleteFriend,
};
