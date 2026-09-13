const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const userSchema= new mongoose.Schema({
  name:{
    type:String,
    required:[true,"name is required"],
    trim:true
  },
  email:{
    type:String,
    required:[true,"email is required"],
    lowercase:true,
    unique:true,
    trim:true,
    match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"please enter a valid email"]

  },
  password:{
    type:String,
    required:[true,"password is required"],
    select:false,
    trim:true
  },
  systemUser:{
    type:Boolean,
    default:false,
    immutable:true,
    select:false
  }
},{timestamps:true});

userSchema.methods.comparePassword=async function(password){
  return await bcrypt.compare(password,this.password);
}

userSchema.pre('save',async function () {
  if(this.isModified('password')){
    this.password=await bcrypt.hash(this.password,10);
  }
 
})

const userModel= mongoose.model("user",userSchema);

module.exports=userModel;