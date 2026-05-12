import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDB } from './config/db';
import shopRoutes from './routes/shopRoutes';
import authRoutes from './routes/authRoutes';
import { orderRoutes } from './routes/orderRoutes';
import { trackingRoutes } from './routes/trackingRoutes';
import paymentRoutes from './routes/paymentRoutes';
import { notificationRoutes } from './routes/notificationRoutes';
import { initStoreScheduler } from './cron/storeScheduler';
import storeRoutes from './routes/storeRoutes';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const httpServer = createServer(app);

// Setup Socket.io for Real-time maps/order tracking
const io = new Server(httpServer, {
  cors: {
    origin: '*', // Configure this to your frontend URL in production
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'NearCart API is running' });
});

app.use('/api/shops', shopRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes(io));
app.use('/api/tracking', trackingRoutes(io));
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes(io));
app.use('/api/stores', storeRoutes);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Join a room based on userId or role
  socket.on('authenticate', (data) => {
    // data: { userId, role }
    if (data.userId) {
      socket.join(`user_${data.userId}`);
      console.log(`User ${data.userId} joined their private room`);
    }
    if (data.role) {
      socket.join(`role_${data.role}`);
      console.log(`User joined role room: role_${data.role}`);
    }
  });

  // Rider joining a room to emit location
  socket.on('join_order_tracking', (orderId) => {
    socket.join(`order_${orderId}`);
    console.log(`Socket ${socket.id} joined tracking room for order_${orderId}`);
  });

  // Rider emitting location update
  socket.on('update_rider_location', (data) => {
    // data: { orderId, riderId, lat, lng, timestamp }
    io.to(`order_${data.orderId}`).emit('rider_location_updated', data);
    
    // Also update Admin live monitoring
    io.to('role_admin').emit('admin_rider_tracking', data);
    
    console.log(`Rider ${data.riderId} location updated for order ${data.orderId}`);
  });

  // Order status updates
  socket.on('update_order_status', (data) => {
    // data: { orderId, status, customerId, shopId }
    io.to(`order_${data.orderId}`).emit('order_status_changed', data);
    io.to(`user_${data.customerId}`).emit('notification', {
      title: 'Order Update',
      message: `Your order is now ${data.status}`,
      orderId: data.orderId
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Initialize Cron Jobs
initStoreScheduler(io);

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
