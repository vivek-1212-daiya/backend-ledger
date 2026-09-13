const express = require("express");
const router = express.Router();
const authMiddleware = require('../middleware/authmiddleware.js');
const accountController = require('../controller/account.controller.js');


/**
 * @GET api/account/
 * @access private
 */
router.get('/', authMiddleware, accountController.accountController);
router.get('/user-account', authMiddleware, accountController.getUserAccountController);
router.get('/balance/:accountId', authMiddleware, accountController.getAccountBalanceController);



module.exports = router;