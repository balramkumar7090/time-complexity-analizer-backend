const express=require("express")
const{createOrder, verifyPayment}=require("../controller/payment.controller")

const router=express.Router()

router.post("/payment",createOrder)
router.post("/verify-payment",verifyPayment)


module.exports=router