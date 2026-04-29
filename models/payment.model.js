const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Aapke User model ka name
        required: false // Agar guest checkout hai toh false, varna true rakhein
    },
    razorpay_order_id: {
        type: String,
        required: true,
        unique: true // Duplicate entries se bachne ke liye
    },
    razorpay_payment_id: {
        type: String,
        required: false, 
    },
    razorpay_signature: {
        type: String,
        required: false, 
    },
    amount: {
        type: Number,
        required: true,
    },
    currency: {
        type: String,
        default: "INR",
    },
    status: {
        type: String,
        enum: ['created', 'success', 'failed'],
        default: 'created',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Payment', paymentSchema);