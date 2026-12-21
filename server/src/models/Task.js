import mongoose from 'mongoose';

export const STATUSES = ['pending', 'in-progress', 'completed'];
export const PRIORITIES = ['low', 'medium', 'high'];

const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: [true, 'Choose a project.'] },
  title: { type: String, required: [true, 'Task name is required.'], trim: true, maxlength: 120 },
  status: { type: String, enum: STATUSES, required: true, default: 'pending' },
  priority: { type: String, enum: PRIORITIES, required: true, default: 'medium' },
  deadline: { type: Date, default: null },
}, { timestamps: true });

export default mongoose.model('Task', schema);
