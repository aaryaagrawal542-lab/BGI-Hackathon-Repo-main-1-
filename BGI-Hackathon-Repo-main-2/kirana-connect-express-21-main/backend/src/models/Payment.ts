import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  shopId: { type: String, required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['razorpay', 'cod', 'manual_upi'], required: true },
  status: { type: String, enum: ['pending', 'success', 'failed', 'refunded'], default: 'pending' },
  
  // Razorpay Specific
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  
  // Manual UPI Specific
  upiId: { type: String },
  screenshotUrl: { type: String },
  verifiedByShop: { type: Boolean, default: false },
  
  // Financial Tracking
  commissionAmount: { type: Number, default: 0 },
  platformFee: { type: Number, default: 0 },
  settlementStatus: { type: String, enum: ['pending', 'settled'], default: 'pending' },
  settledAt: { type: Date }
}, {
  timestamps: true
});

export default mongoose.models.Payment || mongoose.model('Payment', paymentSchema);
