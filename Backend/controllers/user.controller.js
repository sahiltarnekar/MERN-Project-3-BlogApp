const User = require("../models/user.model");
const { plainToHash, hashToplain } = require("../utils/password");


// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    const { username, email, password, mobile } = req.body;

    const hash_pass = await plainToHash(password);

    await User.create({
      username,
      email,
      password: hash_pass,
      mobile,
    });

    res.json({
      success: true,
      message: "Registered successfully",
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};



// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const existUser = await User.findOne({ email });

    if (!existUser) {
      return res.json({
        success: false,
        message: "Email does not exist",
      });
    }

    const match = await hashToplain(password, existUser.password);

    if (!match) {
      return res.json({
        success: false,
        message: "Wrong password",
      });
    }

    const payload = {
      id: existUser._id,
      email: existUser.email,
      name: existUser.username,
    };

    req.session.user = payload;

    res.json({
      success: true,
      message: "Login successfully",
      user: payload
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};



// ================= GET PROFILE =================
exports.getProfile = async (req, res) => {
  if (!req.session.user) {
    return res.json({
      success: false,
      message: "User not authenticated",
    });
  }

  res.json({
    success: true,
    user: req.session.user,
  });
};



// ================= CHECK AUTH =================
exports.checkAuth = async (req, res) => {
  if (!req.session.user) {
    return res.json({
      success: false,
      message: "You are not authenticated",
    });
  }

  res.json({
    success: true,
    user: req.session.user,
  });
};



// ================= LOGOUT =================
exports.logout = async (req, res) => {
  req.session = null;

  res.json({
    success: true,
    message: "Logout successfully",
  });
};

