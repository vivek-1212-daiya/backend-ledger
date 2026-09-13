const mongoose = require('mongoose');
const ledgerModel=require('./ledger.model.js');

const accountSchema= new mongoose.Schema({
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
  },
  status:{
    type:String,
    enum:{
      values:["ACTIVE","FREEZE","DEACTIVE"],
      message:"field only acccept status as ACTIVE,FREEZE,DEACTIVE"
    },
    default:"ACTIVE"
  },
  currency:{
    type:String,
    default:"INR"
  }
},{timestamps:true});


accountSchema.index({user:1,status:1},{
 
  unique:true,
  partialFilterExpression:{
    status:"ACTIVE"
  }
})

accountSchema.methods.getBalance=async function(){


  const balance=await ledgerModel.aggregate([
    {"$match":{account:this._id}},
    {"$group":{
      _id:null,
      totalCredit:{
        $sum:{
          $cond:[{$eq:["$type","CREDIT"]},
        "$amount",
        0
        ]
        }
      },
      totalDebit:{
        $sum:{
          $cond:[
            {$eq:["$type","DEBIT"]},
              "$amount",
              0
            
          ]
        }
      }
    }
    }
      ,{
      $project:{
        _id:0,
        balance:{
        $subtract:["$totalCredit","$totalDebit"]
        }
      }
    }
  ]);

  if(balance.length===0){
    return 0;
  }
  return balance[0].balance;

}

const accountModel= mongoose.model("account",accountSchema);

module.exports=accountModel;
