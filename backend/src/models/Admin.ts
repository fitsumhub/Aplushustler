import mongoose, { Document, Schema } from 'mongoose';

export interface IAdmin extends Document {
  username: string;
  password?: string;
  pin: string;
}

const AdminSchema: Schema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    default: 'admin',
  },
  password: {
    type: String,
    required: true,
  },
  pin: {
    type: String,
    required: true,
  },
}, { timestamps: true });

export default mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);
