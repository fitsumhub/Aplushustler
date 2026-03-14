import mongoose, { Document, Schema } from 'mongoose';

export interface IApp extends Document {
  id: string; // Will be mapped from _id or kept as custom string if needed
  name: string;
  description: string;
  rating: number;
  earnings: string;
  icon: string;
  link: string;
  category: string;
  thumbnail: string;
  gradientClass: string;
  paymentMethods: any[];
  thumbnailText?: string;
}

const AppSchema: Schema = new Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  earnings: {
    type: String,
  },
  icon: {
    type: String,
  },
  link: {
    type: String,
  },
  category: {
    type: String,
  },
  thumbnail: {
    type: String,
  },
  gradientClass: {
    type: String,
  },
  paymentMethods: {
    type: [String],
    default: [],
  },
  thumbnailText: {
    type: String,
    required: false,
  },
}, { timestamps: true });

export default mongoose.models.App || mongoose.model<IApp>('App', AppSchema);
