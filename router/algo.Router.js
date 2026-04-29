const express=require("express")
const{algo}=require("../controller/algo.controller")

const router=express.Router()

router.post("/",algo)



module.exports=router