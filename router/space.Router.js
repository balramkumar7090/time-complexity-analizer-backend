const express=require("express")
const{SpaceComplexity}=require("../controller/space.Controller")

const router=express.Router();

router.post("/",SpaceComplexity)


module.exports=router