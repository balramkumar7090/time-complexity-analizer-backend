const express=require("express")
const{getAIResponse}=require("../controller/ai.controller")

const router=express.Router();

router.post("/",getAIResponse)

module.exports=router