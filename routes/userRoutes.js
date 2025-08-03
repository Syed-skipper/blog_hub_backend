const express = require("express");
const router = express.Router();
const { getUserById } = require("../controllers/userController");
const authenticateToken = require("../middleware/authMiddleWare");

router.get("/:id", authenticateToken, getUserById);

module.exports = router;
