const express = require("express");
const router = express.Router();

const { createUser, loginUser } = require("../Controller/UserService");

// Route for creating a new user
router.post("/register", createUser);

// Route for logging in a user
router.post("/login", loginUser);

module.exports = router;
