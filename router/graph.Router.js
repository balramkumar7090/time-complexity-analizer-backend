const express=require("express")
const{graph}=require("../controller/graph.Controller")

const router=express.Router();

router.post("/",graph);


module.exports=router