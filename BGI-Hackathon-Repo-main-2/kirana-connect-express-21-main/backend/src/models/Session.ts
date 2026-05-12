import mongoose, { Document, Schema } from 'mongoose';

export interface ISession extends Document {
  userId: mongoose.Types.ObjectId;
  deviceId: string;
  deviceInfo: string;
  refreshToken: string;
  lastLogin: Date;
  isActive: boolean;
}

const SessionSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  deviceId: { type: String, required: true },
  deviceInfo: { type: String },
  refreshToken: { type: String, required: true },
  lastLogin: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<ISession>('Session', SessionSchema);
