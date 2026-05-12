import mongoose, { Document, Schema } from 'mongoose';

export type OrderStatus = 'placed' | 'accepted' | 'packing' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface IOrder extends Document {
  customerId: mongoose.Types.ObjectId;
  shopId: mongoose.Types.ObjectId;
  riderId?: mongoose.Types.ObjectId;
  items: Array<{
    productId: mongoose.Types.ObjectId;
    name: string;
    qty: number;
    price: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  platformFee: number;
  total: number;
  paymentMode: 'cod' | 'online';
  status: OrderStatus;
  address: {
    label: string;
    line: string;
    lat: number;
    lng: number;
  };
}

const OrderSchema: Schema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  shopId: { type: Schema.Types.ObjectId, ref: 'Shop', required: true },
  riderId: { type: Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  platformFee: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMode: { type: String, enum: ['cod', 'online'], required: true },
  status: { 
    type: String, 
    enum: ['placed', 'accepted', 'packing', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'placed' 
  },
  address: {
    label: { type: String, required: true },
    line: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  }
}, {
  timestamps: true
});

export default mongoose.model<IOrder>('Order', OrderSchema);
