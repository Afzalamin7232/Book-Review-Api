const express=require("express");
const authController = require("../controller/auth.controller");

const authRouter=express.Router();


authRouter.post("/signup",authController.register)
authRouter.post("/login",authController.login)

module.exports=authRouter;