const crypto = require('crypto');
const Razorpay = require('razorpay');
const Payment = require('../models/payment.model');

// Razorpay Instance
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. Order Create Karne Ka Function
const createOrder = async (req, res) => {
    try {
        const options = {
            amount: req.body.amount * 100, // Amount in paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);

        // Database mein entry create karein
        await Payment.create({
            razorpay_order_id: order.id,
            amount: req.body.amount,
            status: 'created'
        });

        res.json(order);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error creating order");
    }
};

// 2. Verification Function (Jo aapne likha tha)
const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        await Payment.findOneAndUpdate(
            { razorpay_order_id: razorpay_order_id },
            { 
                razorpay_payment_id: razorpay_payment_id, 
                razorpay_signature: razorpay_signature,
                status: 'success' 
            }
        );
        res.json({ success: true });
    } else {
        res.status(400).json({ success: false });
    }
};

module.exports = { createOrder, verifyPayment };