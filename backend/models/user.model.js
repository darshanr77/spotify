// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true }, // Clerk user ID
  email: { type: String, required: true },
  name: { type: String },
  imageUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model('User', userSchema);
