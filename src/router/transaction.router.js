const router=require('express').Router();
const transaction=require('../controller/transaction.controller.js');
const authmiddleware=require('../middleware/authmiddleware.js');
const systemUserMiddleware = require('../middleware/systemUserMiddleware.js');



router.post('/create-transaction',authmiddleware,transaction.transactionController);
console.log("hello");
router.post('/initial-funding',systemUserMiddleware,transaction.initialFundingController);



module.exports=router;



