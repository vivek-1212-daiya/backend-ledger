const accountModel=require("../model/account.model.js");


async function accountController(req,res){
  const user=req.user;
  const id=user._id;
  const account=await accountModel.create({
    user:id
  });

  res.status(201).json({
    mesage:"account created successfully",
    account
  });

}


async function getUserAccountController(req,res){
  const accountList= await accountModel.find({
    user:req.user._id
  });

  res.status(200).json({
    accountList
  });
}

async function getAccountBalanceController(req,res){
  const {accountId}=req.params;
  const account= await accountModel.findOne({user:req.user._id,_id:accountId});
  
  if(!account){
    return res.status(403).json({
      message:"unauthorised error, this account id is not of you"
    });
  
  }
  
  const balance= await account.getBalance();
  res.status(200).json({
    message:`Your account balance is ${balance}`
  });


}



module.exports={accountController, getUserAccountController,getAccountBalanceController};