import express from 'express';
import Order from '../models/Order';
import User from '../models/User';
import { sendPushNotification } from '../lib/fcm';
import { Server } from 'socket.io';

const router = express.Router();

export const orderRoutes = (io: Server) => {
  // Get orders for a specific user (customer, shopkeeper, or rider)
  router.get('/', async (req, res) => {
    try {
      const { userId, role } = req.query;
      let query = {};
      if (role === 'customer') query = { customerId: userId };
      else if (role === 'shopkeeper') query = { shopId: userId };
      else if (role === 'rider') query = { riderId: userId };
      else if (role === 'admin') query = {}; // Admin sees all

      const orders = await Order.find(query).sort({ createdAt: -1 });
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching orders', error });
    }
  });

  // Create new order
  router.post('/', async (req, res) => {
    try {
      const newOrder = new Order(req.body);
      const savedOrder = await newOrder.save();

      // Emit to shopkeeper in real-time
      io.to(`role_shopkeeper`).emit('new_order', savedOrder);
      
      // Notify Shopkeeper via FCM
      // In reality, we'd lookup the exact shopkeeper user by shopId, here we assume all shopkeepers get it for demo
      // or we just send it to a general topic. For now, assuming the demo shopkeeper ID is known or we broadcast to admins
      
      res.status(201).json(savedOrder);
    } catch (error) {
      res.status(400).json({ message: 'Error creating order', error });
    }
  });

  // Update order status
  router.patch('/:id/status', async (req, res) => {
    try {
      const { status, riderId } = req.body;
      const updateData: any = { status };
      if (riderId) updateData.riderId = riderId;

      const order = await Order.findByIdAndUpdate(req.params.id, updateData, { new: true });
      if (!order) return res.status(404).json({ message: 'Order not found' });

      // Notify relevant parties via Socket
      io.to(`order_${order._id}`).emit('order_status_changed', order);
      
      const customer = await User.findById(order.customerId);
      if (customer) {
        await sendPushNotification(
          customer._id.toString(),
          'customer',
          'Order Status Updated',
          `Your order #${order.id.slice(-6)} is now ${status.replace(/_/g, ' ')}`,
          'order_status',
          customer.fcmToken,
          order.id
        );
        
        io.to(`user_${order.customerId}`).emit('new_notification', {
          title: 'Order Status Updated',
          body: `Your order is now ${status.replace(/_/g, ' ')}`,
          type: 'order_status',
          createdAt: new Date()
        });
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: 'Error updating order status', error });
    }
  });

  return router;
};

export default router;
