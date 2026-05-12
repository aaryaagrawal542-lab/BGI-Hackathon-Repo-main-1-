import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['customer', 'shopkeeper', 'rider', 'admin'], required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['order_status', 'payment_alert', 'system_alert', 'rider_assignment'],
    required: true 
  },
  relatedId: { type: String }, // e.g., Order ID or Payment ID
  isRead: { type: Boolean, default: false },
  fcmMessageId: { type: String } // To track if actually delivered via FCM
}, {
  timestamps: true
});

export default mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
