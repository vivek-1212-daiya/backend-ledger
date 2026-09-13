const express= require('express');
const router=express.Router();
const authController=require('../controller/auth.controller.js');

/**
 * @POST /api/auth/register
 * @description- use for register
 * @access- public
 */
router.post('/register',authController.userRegisterController);

/**
 * @POST /api/auth/login
 * @description- use for login
 * @access- public
 */

router.post('/login',authController.userLoginController);

/**
 * @GET api/auth/logout
 * @description uses for logout
 * @access private
 */

router.get('/logout',authController.userLogoutController);


module.exports=router;