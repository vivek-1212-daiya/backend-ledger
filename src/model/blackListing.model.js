const mongoose= require('mongoose');

const blackListingSchema= new mongoose.Schema({
  token:{
    type:String,
    required:true,
    immutable:true
  },
    createdAt: {
    type: Date,
    default: Date.now,
    expires: 60*60*24*3 // Expire document (3 d) after createdAt
  }
},{timestamps:true});

const blackListingModel= mongoose.model("blackListingModel",blackListingSchema);
module.exports=blackListingModel;
