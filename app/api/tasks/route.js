import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Task from '@/lib/models/Task';
import { authenticate, requireAdmin } from '@/lib/auth';

// GET /api/tasks
export async function GET(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    let query;
    if (user.role === 'admin') {
      query = projectId ? Task.find({ projectId }) : Task.find();
    } else {
      query = Task.find({ assignedTo: user._id });
    }

    const tasks = await query
      .populate('projectId', 'title')
      .populate('assignedTo', 'name email');

    return NextResponse.json({ success: true, data: tasks });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// POST /api/tasks
export async function POST(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const { title, description, projectId, assignedTo, dueDate } = await request.json();

    // Lazy-load Project model to avoid circular issues
    const Project = (await import('@/lib/models/Project')).default;
    const project = await Project.findById(projectId);
    if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });

    const task = await Task.create({ title, description, projectId, assignedTo, dueDate });

    project.tasks.push(task._id);
    await project.save();

    return NextResponse.json({ success: true, data: task }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
