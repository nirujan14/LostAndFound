import mongoose from 'mongoose';

const lostItemSchema = new mongoose.Schema({
  indexNumber: { type: String, required: true },
  productName: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('LostItem', lostItemSchema);
