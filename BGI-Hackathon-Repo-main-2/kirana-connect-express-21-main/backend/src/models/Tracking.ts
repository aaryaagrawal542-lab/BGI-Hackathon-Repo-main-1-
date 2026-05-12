import mongoose, { Document, Schema } from 'mongoose';

export interface ITracking extends Document {
  orderId: mongoose.Types.ObjectId;
  riderId: mongoose.Types.ObjectId;
  currentLocation: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
  };
  routeHistory: Array<{
    coordinates: [number, number];
    timestamp: Date;
  }>;
  status: 'active' | 'completed' | 'inactive';
}

const TrackingSchema: Schema = new Schema({
  orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
  riderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }
  },
  routeHistory: [{
    coordinates: { type: [Number] },
    timestamp: { type: Date, default: Date.now }
  }],
  status: { type: String, enum: ['active', 'completed', 'inactive'], default: 'active' }
}, {
  timestamps: true
});

TrackingSchema.index({ currentLocation: '2dsphere' });

export default mongoose.model<ITracking>('Tracking', TrackingSchema);
