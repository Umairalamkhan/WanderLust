const express=require("express");
const router=express.Router({mergeParams:true});
const User= require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport=require("passport");
const { savedRedirectUrl } = require("../middleware.js");

const userController=require("../controllers/users.js");
// Signup form
router.route("/signup")
    .get(userController.renderSignupForm) // render Sign up Form
    .post(wrapAsync(userController.signup)); // Save the signup data

// LOG IN
router.route("/login")
    .get(userController.renderLoginForm) // render login form
    .post(savedRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),userController.login); // loging user 

router.get("/logout",userController.logout);

module.exports=router;