const express = require("express");
const { register, login, getAllUsers } = require("../Controller/userController");
const router = express.Router();


// Route for user registration
router.post("/register", register);

router.post("/login", login)

router.get("/all", getAllUsers);


module.exports = router;