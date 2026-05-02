import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Please add a project title'], trim: true },
  description: { type: String, required: [true, 'Please add a description'] },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
