import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Project from '@/lib/models/Project';
import { authenticate, requireAdmin } from '@/lib/auth';

// GET /api/projects/[id]
export async function GET(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    const project = await Project.findById(params.id)
      .populate('members', 'name email')
      .populate('tasks');

    if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });

    if (user.role !== 'admin' && !project.members.some(m => m._id.toString() === user._id.toString())) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 403 });
    }

    return NextResponse.json({ success: true, data: project });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// PUT /api/projects/[id]
export async function PUT(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const body = await request.json();
    const project = await Project.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: project });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// DELETE /api/projects/[id]
export async function DELETE(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const project = await Project.findByIdAndDelete(params.id);
    if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: {} });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
