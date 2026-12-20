
const blackListingModel = require("../model/blackListing.model.js");
const userModel = require("../model/user.model.js");
const jwt = require("jsonwebtoken");




async function authmiddleware(req, res, next) {
  
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    const isBlackListed = await blackListingModel.findOne({ token });
    if (isBlackListed) {
      return res.status(401).json({
        message: "this token is blacklisted, so we cant proceed"
      });
    }
    if (!token) {
      return res.status(401).json({
        message: "token invalid"
      });
    }
    let data;
    try{
     data = jwt.verify(token, process.env.JWT_SECRET);
    }catch(err){
      console.log("jwt error",err);
    }
    const user = await userModel.findOne({ _id: data.id });
    if (!user) {
      return res.status(401).json({
        message: "token invalid"
      });
    }

    req.user = user;
    next();
  

}

module.exports = authmiddleware;