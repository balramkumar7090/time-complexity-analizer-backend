const express=require("express")
const{signup,login,getProfile }=require("../controller/user.Controller")
const {auth}=require("../middleware/user.Middleware")


const router=express.Router();

router.post("/signup",signup)
router.post("/login",login)
router.get("/profile",auth, getProfile)


module.exports=router