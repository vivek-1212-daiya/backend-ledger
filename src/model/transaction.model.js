const mongoose=require('mongoose');

const transactionSchema= new mongoose.Schema({
  fromAccount:{
    type:String,
    required:[true,"fromAccount is necessory"],
    immutable:true
  },
  toAccount:{
    type:String,
    required:[true,"toAccount is necessory"],
    immutable:true
  },
  idempotencyKey:{
    type:String,
    required:[true,"idempotency key is required"],
    immutable:true,
    unique:true
  },
  status:{
    type:String,
    enum:{
      values:["COMPLETED","PENDING","REVERSE","NOTCOMPLETED"]
    },
    default:"PENDING"
  },
  amount:{
    type:Number,
    required:true,
    min:[0,"amount cant be negative"],
    immutable:true
  }
  
},{timestamps:true});

const transactionModel=mongoose.model("transaction",transactionSchema);
module.exports=transactionModel;