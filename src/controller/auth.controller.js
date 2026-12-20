const userModel = require('../model/user.model.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// const mailer = require('../services/mail.service.js');
const blackListingModel = require('../model/blackListing.model.js');
/**
 * @name registerController
 * @description- uses for register
 * @access- public
 */

async function userRegisterController(req, res) {


  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({
      message: 'all field are required'
    });

  }
  const isEmailExist = await userModel.findOne({ email });
  if (isEmailExist) {
    return res.status(400).json({
      message: "user with this email already exist"
    });
  }



  const user = await userModel.create({
    name,
    email,
    password
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });
  res.cookie("token", token);
  res.status(201).json({
    message: "user registered",
    user: {
      username: user.name,
      email: user.email,
      id: user._id,
      token
    }
  });

  // mailer(user.email);


}

/**
 * @name login
 * @description-for login
 * @access- public
 */

async function userLoginController(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "all field are required"
    });
  }

  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(400).json({
      message: "wrong email or password"
    });
  }

  const decoded = await user.comparePassword(password);
  if (!decoded) {
    return res.status(400).json({
      message: "wrong email or password"
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });
  await blackListingModel.findOneAndDelete({ token });
  res.cookie("token", token);
  return res.status(200).json({
    message: "login successfull",
    user: {
      name: user.name,
      id: user._id,
      email: user.email
    }
  });


}

/**
 * @name logout api
 */

async function userLogoutController(req, res) {

  const token = req.cookies.token;
  if (!token) {
    return res.send("you are already logged out");

  }
  await blackListingModel.create({ token });
  res.clearCookie("token");
  res.send("user successfully loggedOut");


}

module.exports = { userLoginController, userRegisterController, userLogoutController }