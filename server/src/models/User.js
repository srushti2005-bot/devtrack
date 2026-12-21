import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email.'] },
  passwordHash: { type: String, required: true, select: false },
}, { timestamps: true });

export default mongoose.model('User', schema);
