const express=require("express")
const{editor}=require("../controller/editor.Controller")

const router=express.Router()

router.post("/",editor)



module.exports=router