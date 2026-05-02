import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Task from '@/lib/models/Task';
import { authenticate, requireAdmin } from '@/lib/auth';

// PUT /api/tasks/[id]
export async function PUT(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    let task = await Task.findById(params.id);
    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });

    const body = await request.json();

    if (user.role === 'member') {
      const isAssigned = task.assignedTo.some(id => id.toString() === user._id.toString());
      if (!isAssigned) return NextResponse.json({ message: 'Not authorized to update this task' }, { status: 403 });

      const { status } = body;
      if (!status) return NextResponse.json({ message: 'Please provide status' }, { status: 400 });
      task.status = status;
      await task.save();
    } else {
      task = await Task.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    }

    return NextResponse.json({ success: true, data: task });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// DELETE /api/tasks/[id]
export async function DELETE(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const task = await Task.findById(params.id);
    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });

    const Project = (await import('@/lib/models/Project')).default;
    const project = await Project.findById(task.projectId);
    if (project) {
      project.tasks = project.tasks.filter(t => t.toString() !== task._id.toString());
      await project.save();
    }

    await task.deleteOne();
    return NextResponse.json({ success: true, data: {} });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
