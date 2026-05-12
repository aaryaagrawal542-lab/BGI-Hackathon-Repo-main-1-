import express from 'express';
import Tracking from '../models/Tracking';
import { Server } from 'socket.io';

const router = express.Router();

export const trackingRoutes = (io: Server) => {
  // Update rider location
  router.post('/update', async (req, res) => {
    try {
      const { orderId, riderId, lat, lng } = req.body;
      
      let tracking = await Tracking.findOne({ orderId, riderId, status: 'active' });
      
      if (!tracking) {
        tracking = new Tracking({
          orderId,
          riderId,
          currentLocation: { type: 'Point', coordinates: [lng, lat] },
          routeHistory: [{ coordinates: [lng, lat] }]
        });
      } else {
        tracking.currentLocation = { type: 'Point', coordinates: [lng, lat] };
        tracking.routeHistory.push({ coordinates: [lng, lat], timestamp: new Date() });
      }
      
      await tracking.save();

      // Emit to tracking room
      io.to(`order_${orderId}`).emit('rider_location_updated', {
        orderId,
        riderId,
        lat,
        lng,
        timestamp: new Date()
      });

      res.json({ message: 'Location updated' });
    } catch (error) {
      res.status(500).json({ message: 'Error updating location', error });
    }
  });

  // Get tracking history for an order
  router.get('/:orderId', async (req, res) => {
    try {
      const tracking = await Tracking.findOne({ orderId: req.params.orderId }).sort({ createdAt: -1 });
      if (!tracking) return res.status(404).json({ message: 'Tracking data not found' });
      res.json(tracking);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching tracking', error });
    }
  });

  return router;
};

export default router;
