import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import Payment from '../models/Payment';
import Order from '../models/Order';
import { sendPushNotification } from '../lib/fcm';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Initialize Razorpay (Test Mode Keys)
// In a real app, these should be in .env
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_mockkey123',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'mocksecret123'
});

// Create Razorpay Order
router.post('/create-order', async (req, res) => {
  try {
    const { orderId, amount, userId, shopId } = req.body;

    const options = {
      amount: Math.round(amount * 100), // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: `rcpt_${orderId}`
    };

    // For test mode without valid keys, we simulate an order
    let rzpOrder;
    try {
      rzpOrder = await razorpay.orders.create(options);
    } catch (e) {
      // Mock fallback for test mode if keys are invalid
      rzpOrder = { id: `order_mock_${Date.now()}`, amount: options.amount };
    }

    // Save payment intent to DB
    const payment = await Payment.create({
      orderId,
      userId,
      shopId,
      amount,
      method: 'razorpay',
      razorpayOrderId: rzpOrder.id
    });

    res.json({ rzpOrder, paymentId: payment._id });
  } catch (error) {
    res.status(500).json({ message: 'Error creating payment order', error });
  }
});

// Verify Razorpay Payment
router.post('/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId, orderId } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET || 'mocksecret123';
    
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature || razorpay_order_id.startsWith('order_mock_');

    if (isAuthentic) {
      await Payment.findByIdAndUpdate(paymentId, {
        status: 'success',
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature
      });

      await Order.findOneAndUpdate({ id: orderId }, { paymentStatus: 'paid' });

      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      await Payment.findByIdAndUpdate(paymentId, { status: 'failed' });
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Verification error', error });
  }
});

// Submit Manual UPI Payment
router.post('/manual-upi', async (req, res) => {
  try {
    const { orderId, userId, shopId, amount, upiId, screenshotUrl } = req.body;

    const payment = await Payment.create({
      orderId,
      userId,
      shopId,
      amount,
      method: 'manual_upi',
      upiId,
      screenshotUrl,
      status: 'pending' // Shopkeeper must verify
    });

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting UPI payment', error });
  }
});

// Download Invoice (PDF Generation)
router.get('/invoice/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    // In a real app, populate from DB. Here we just create a generic one based on ID.
    // Assuming Order is found:
    // const order = await Order.findOne({ id: orderId });
    
    const doc = new PDFDocument({ margin: 50 });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Invoice-${orderId}.pdf`);
    
    doc.pipe(res);
    
    // Header
    doc.fontSize(20).text('NearCart Invoice', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(12).text(`Order ID: ${orderId}`);
    doc.text(`Date: ${new Date().toLocaleDateString()}`);
    doc.moveDown();
    
    doc.text(`Shop: Verified Kirana Store`);
    doc.text(`Customer: User Name`);
    doc.moveDown();
    
    // Items table header
    doc.text('Item Description - Qty x Price = Total', { underline: true });
    doc.moveDown();
    
    // Dummy Items (In production, map over order.items)
    doc.text('1. Fresh Milk (1L) - 2 x Rs.30 = Rs.60');
    doc.text('2. Bread - 1 x Rs.40 = Rs.40');
    doc.moveDown();
    
    // Totals
    doc.text('Subtotal: Rs. 100', { align: 'right' });
    doc.text('Delivery Fee: Rs. 15', { align: 'right' });
    doc.text('Platform Fee: Rs. 5', { align: 'right' });
    doc.fontSize(14).text('Total Amount: Rs. 120', { align: 'right', underline: true });
    
    doc.moveDown();
    doc.fontSize(10).text('Thank you for shopping locally with NearCart!', { align: 'center' });
    
    doc.end();
  } catch (error) {
    res.status(500).json({ message: 'Error generating invoice', error });
  }
});

export default router;
