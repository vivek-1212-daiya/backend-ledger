const jwt= require("jsonwebtoken");
const userModel = require("../model/user.model");
const blackListingModel=require("../model/blackListing.model.js");


async function systemUserMiddleware(req,res,next){
try{
  const token= req.cookies.token;
  if(!token){
    return res.status(400).json({
      message:"token not found"
    })
  }
  const isBlackListed= await blackListingModel.findOne({token});
  if(isBlackListed){
    return res.json({
      message:"this token is isBlackListed, so we cant proceed"
    });
  }
  const decoded= jwt.verify(token,process.env.JWT_SECRET);
  if(!decoded){
    return res.status(400).json({
      mesage:"token invalid"
    })
  }
  /*
  const user= await userModel.findOne({_id:decoded.id,systemUser:true});
  if(!user){
    return res.status(400).json({
      message:"token invalid"
    })
  }*/
 const user= await userModel.findOne({_id:decoded.id}).select("+systemUser");
 if(user&&!user.systemUser){
      return res.status(400).json({
      message:"token invalid"
    });
 }

  req.user=user;
  next();
}catch(err){
  console.log(err);
}

}

module.exports=systemUserMiddleware;