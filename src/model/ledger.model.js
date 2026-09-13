const mongoose=require("mongoose");

const ledgerSchema= new mongoose.Schema({
  account:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"account",
    required:true,
    immutable:true
    ,index:true
  },
  transaction:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"transaction",
    immutable:true
  },
  amount:{
    type:Number,
    required:true,
    min:0,
    immutable:true
  },
  type:{
    type:String,
    enum:{
      values:["CREDIT","DEBIT"],
      message:"you can write CREDIT and DEBIT"
    },
    required:true,
    immutable:true,
    index:true
  }

},{timestamps:true});

async function preventModification(){

  if(!this.isNew){
  const err="ledger is a single sorce of truth, so it cant be modified";
  throw new Error(err);
  }
}
// ye isNew only save vale ko handel krne k liye,jb pehli baar save ho to next ho jaaye and aagee isNew sambhal lega

ledgerSchema.pre("replaceOne",preventModification);
ledgerSchema.pre("findOneAndReplace",preventModification);
ledgerSchema.pre("save", preventModification);

ledgerSchema.pre("deleteMany", preventModification);

ledgerSchema.pre("findOneAndUpdate", preventModification);

ledgerSchema.pre("updateOne", preventModification);

ledgerSchema.pre("updateMany", preventModification);

ledgerSchema.pre("findOneAndDelete", preventModification);

ledgerSchema.pre("deleteOne", preventModification);


const ledgerModel=mongoose.model("ledger",ledgerSchema);

module.exports=ledgerModel;