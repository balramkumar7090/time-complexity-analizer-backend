const express=require("express")
const{optimize}=require("../controller/optimize.controller")

const router=express.Router();

router.post("/",optimize)



module.exports=router;