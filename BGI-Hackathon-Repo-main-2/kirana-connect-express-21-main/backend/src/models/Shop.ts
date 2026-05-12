import mongoose, { Document, Schema } from 'mongoose';

export interface IShop extends Document {
  ownerId: mongoose.Types.ObjectId;
  name: string;
  ownerName: string;
  address: string;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  distanceKm?: number; // Virtual/calculated
  rating: number;
  isOpen: boolean;
  verified: boolean;
  image: string;
  categories: string[];
}

const ShopSchema: Schema = new Schema({
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  ownerName: { type: String, required: true },
  address: { type: String, required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lng, lat]
  },
  rating: { type: Number, default: 0 },
  isOpen: { type: Boolean, default: false },
  verified: { type: Boolean, default: false },
  image: { type: String },
  categories: [{ type: String }]
}, {
  timestamps: true
});

// Index for geospatial queries (finding nearby shops)
ShopSchema.index({ location: '2dsphere' });

export default mongoose.model<IShop>('Shop', ShopSchema);
