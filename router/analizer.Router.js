const express=require("express")
const{analyzeCode}=require("../controller/analizer.controller")

const router=express.Router();

router.post("/analizer",analyzeCode)


module.exports=router