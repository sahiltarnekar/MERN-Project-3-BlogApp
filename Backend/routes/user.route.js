const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  logout,
  getProfile,
  checkAuth
} = require("../controllers/user.controller");

const { verifyUser } = require("../middlewere/verifiy");

router.post("/signup", signup);
router.post("/login", login);
router.get("/getProfile", verifyUser, getProfile);
router.get("/checkAuth", verifyUser, checkAuth);
router.get("/logout", verifyUser, logout);

module.exports = router;
