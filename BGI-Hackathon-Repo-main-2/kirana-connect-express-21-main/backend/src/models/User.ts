import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  phone: string;
  name?: string;
  role: 'customer' | 'shopkeeper' | 'rider' | 'admin';
  coins: number;
  isVerified: boolean;
  fcmToken?: string;
  isDemo?: boolean;
  addresses: Array<{
    label: string;
    line: string;
    lat: number;
    lng: number;
    isDefault: boolean;
  }>;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  phone: { type: String, required: true, unique: true },
  name: { type: String },
  role: { 
    type: String, 
    enum: ['customer', 'shopkeeper', 'rider', 'admin'], 
    default: 'customer' 
  },
  coins: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  fcmToken: { type: String },
  isDemo: { type: Boolean, default: false },
  addresses: [{
    label: { type: String },
    line: { type: String },
    lat: { type: Number },
    lng: { type: Number },
    isDefault: { type: Boolean, default: false }
  }],
  // Shopkeeper Specific
  isOpen: { type: Boolean, default: false },
  nextOpenTime: { type: String },
  closeReason: { type: String }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
