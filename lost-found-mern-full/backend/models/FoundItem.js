import mongoose from 'mongoose';

const foundItemSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  foundLocation: { type: String, required: true },
  image: { type: String },
  fineAmount: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('FoundItem', foundItemSchema);
