const mongoose = require("mongoose");
const accountModel = require("../model/account.model.js");
const transactionModel  = require("../model/transaction.model.js");
const ledgerModel  = require("../model/ledger.model.js");
// const emailService=require("../services/mail.service.js");

/**
 * validate the input fields
 * check for active accounts
 * handel the idempotency key
 * check balance
 * make transaction
 * give datails
 * email send
 */

/**
 * @name transactionController
 * @description user for transaction only
 * @access private
 */

async function transactionController(req,res){

  //validation of data
  const {fromAccount, toAccount, idempotencyKey, amount}=req.body;
  if(!fromAccount||!toAccount||!idempotencyKey||!amount){
    return res.status(400).json({
      message:"all fields are required"
    });
  }
  const isFromAccountValid= await accountModel.findOne({_id:fromAccount,user:req.user._id});
  const fromUserId=req.user._id;
  const isToAccountValid=await accountModel.findOne({_id:toAccount}).populate("user");
  if(!isFromAccountValid||!isToAccountValid){
    return res.status(400).json({
      isFromAccountValid,
      fromAccount,
      fromUserId,

      message:"provided account id's are not valid"
    });
  }

  //check for active accounts

  if(isFromAccountValid.status!="ACTIVE"||isToAccountValid.status!="ACTIVE"){
    return res.status(400).json({
      message:"for transaction there must be active account"
    })
  }

  //check for idempotencyKey

  isIdempotencyKeyValid=await transactionModel.findOne({idempotencyKey});
  if(isIdempotencyKeyValid){
    if(isIdempotencyKeyValid.status=="PENDING"){
      return res.status(400).json({
        message:"req. is pending,please wait"
      });
    }
    if(isIdempotencyKeyValid.status=="COMPLETED"){
      return res.status(400).json({
        message:"req. is already completed"
      });
    }
    if(isIdempotencyKeyValid.status=="REVERSE"){
      return res.status(400).json({
        message:"payment has been reversed"
      });
    }        
    if(isIdempotencyKeyValid.status=="NOTCOMPLETED"){
      return res.status(400).json({
        message:"req. is notCompleted, please try sometimes letter"
      });
    }
  }

  //check for sufficient Balance

  const balance=await isFromAccountValid.getBalance();
  console.log(balance);
  if(balance<amount){
    return res.status(400).json({
      message: "not sufficien balance"
    });
  }

  //Transaction starts

  let transaction;
  let session;
  try{
   session= await mongoose.startSession();
  await session.startTransaction();

  
  transaction=(await transactionModel.create([{
    fromAccount:isFromAccountValid._id,
    toAccount:isToAccountValid._id,
    idempotencyKey,
    amount,

  }]))[0];

  const ledgerDebit=await ledgerModel.create([{
    account:isFromAccountValid._id,
    transaction:transaction._id,
    amount,
    type:"DEBIT"

  }],{session});

  //   await (()=>{
  //   return new Promise((resolve)=>{
  //     setTimeout(resolve,30*1000);
  //   });
  // })();

  const ledgerCredit=await ledgerModel.create([{
  account:isToAccountValid._id,
  transaction:transaction._id,
  amount,
  type:"CREDIT"

  }],{session});

  const update=await transactionModel.findOneAndUpdate({_id:transaction._id},{status:"COMPLETED"},{session,new:true});
  await session.commitTransaction();
  session.endSession();
  res.status(201).json({
    message: "Transfer Successful"
    ,
    update
});

}catch (err) {
  await session.abortTransaction();
  await session.endSession();
  const update=await transactionModel.findOneAndUpdate({_id:transaction._id},{status:"NOTCOMPLETED"},{session,new:true
  });
  console.log(err);

  return res.status(500).json({
    message: "Transaction failed"
  });
}

// const toAccountEmail=isToAccountValid.user.email;
// const fromAccountEmail=req.user.email;
/*
await emailService.sendEmailForCredit({toAccountEmail,fromAccountEmail});
await emailService.sendEmailForDebit({toAccountEmail,fromAccountEmail});
*/


}

/**
 * @name initialFundingController
 * @description uses for initial funding from system user only
 * @access private
 */
async function initialFundingController(req,res){

  // Validation of data
  const {toAccount,amount,idempotencyKey}=req.body;
  if(!toAccount||!amount||!idempotencyKey){
    return res.status(400).json({
      message:"all fields are required"
    });
  }

  const isToAccountValid= await accountModel.findOne({_id:toAccount});
  if(!isToAccountValid){
    return res.json({
      message:"toAccount is not valid"
    });
  }
  

  const fromUserAccount= await accountModel.findOne({
    user:req.user._id
  });

  if(!fromUserAccount){
    return res.json({message:"user dont have any account"});
  }

  if(fromUserAccount.status!="ACTIVE"||isToAccountValid.status!="ACTIVE"){
    return res.status(400).json({
      message:"for transaction there must be active account"
    })
  }
  

  const isIdempotencyKeyValid=await transactionModel.findOne({idempotencyKey});
  if(isIdempotencyKeyValid){
    if(isIdempotencyKeyValid.status=="PENDING"){
      return res.status(400).json({
        message:"req. is pending,please wait"
      });
    }
    if(isIdempotencyKeyValid.status=="COMPLETED"){
      return res.status(400).json({
        message:"req. is already completed"
      });
    }
    if(isIdempotencyKeyValid.status=="REVERSE"){
      return res.status(400).json({
        message:"payment has been reversed"
      });
    }        
    if(isIdempotencyKeyValid.status=="NOTCOMPLETED"){
      return res.status(400).json({
        message:"req. is notCompleted, please try sometimes letter"
      });
    }
  }

  const session= await mongoose.startSession();
  session.startTransaction();
  let transaction;
  try{
   transaction= (await transactionModel.create([{
    fromAccount:fromUserAccount._id,
    toAccount:isToAccountValid._id,
    amount,
    idempotencyKey
  }]))[0];

    const ledgerDebit=await ledgerModel.create([{
    account:fromUserAccount._id,
    transaction:transaction._id,
    amount,
    type:"DEBIT"

  }],{session});

  // await (()=>{
  //   return new Promise(resolve=>setTimeout(resolve,15*1000));
  // })()

  const ledgerCredit=await ledgerModel.create([{
  account:isToAccountValid._id,
  transaction:transaction._id,
  amount,
  type:"CREDIT"

  }],{session});

  const update=await transactionModel.findOneAndUpdate({_id:transaction._id},{status:"COMPLETED"},{session,new:true
  });
  await session.commitTransaction();
  await session.endSession();
  res.status(201).json({
    message: "initial-Transfer Successful"
    ,
    update
});

}catch (err) {
  await session.abortTransaction();
  await session.endSession();
  const update=await transactionModel.findOneAndUpdate({_id:transaction._id},{status:"NOTCOMPLETED"},{session,new:true
  });
  console.log(err);

  return res.status(500).json({
    message: "Transaction failed"
  });
}

// const toAccountEmail=isToAccountValid.user.email;
// const fromAccountEmail=req.user.email;
/*

await emailService.sendEmailForCredit({toAccountEmail,fromAccountEmail,amount});
await emailService.sendEmailForDebit({toAccountEmail,fromAccountEmail,amount});

*/
}

module.exports={transactionController,initialFundingController};