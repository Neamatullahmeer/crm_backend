const express = require("express");
const router = express.Router();

const {
  getProfile
} = require("../controllers/user.controller");

// GET /profile
router.get("/profile", getProfile);

module.exports = router;
