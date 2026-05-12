import express from 'express';
import Notification from '../models/Notification';
import User from '../models/User';
import { sendPushNotification } from '../lib/fcm';
import { Server } from 'socket.io';

const router = express.Router();

export const notificationRoutes = (io: Server) => {
  // Save FCM Token
  router.post('/save-token', async (req, res) => {
    try {
      const { userId, fcmToken } = req.body;
      await User.findByIdAndUpdate(userId, { fcmToken });
      res.json({ message: 'Token saved successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error saving token', error });
    }
  });

  // Get User Notifications
  router.get('/:userId', async (req, res) => {
    try {
      const notifications = await Notification.find({ userId: req.params.userId })
        .sort({ createdAt: -1 })
        .limit(50);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching notifications', error });
    }
  });

  // Mark as Read
  router.patch('/:id/read', async (req, res) => {
    try {
      await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
      res.json({ message: 'Marked as read' });
    } catch (error) {
      res.status(500).json({ message: 'Error updating notification', error });
    }
  });

  // Admin/System: Send Notification
  router.post('/send', async (req, res) => {
    try {
      const { userId, role, title, body, type, relatedId } = req.body;
      
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ message: 'User not found' });

      const result = await sendPushNotification(
        userId, role, title, body, type, user.fcmToken, relatedId
      );

      // Emit via Socket.IO for real-time in-app delivery
      io.to(`user_${userId}`).emit('new_notification', {
        title, body, type, relatedId, createdAt: new Date()
      });

      res.json(result);
    } catch (error) {
      res.status(500).json({ message: 'Error sending notification', error });
    }
  });

  return router;
};

export default router;
