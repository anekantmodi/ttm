import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Project from '@/lib/models/Project';
import { authenticate, requireAdmin } from '@/lib/auth';

// GET /api/projects
export async function GET(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    let projects;
    if (user.role === 'admin') {
      projects = await Project.find().populate('members', 'name email').populate('tasks');
    } else {
      projects = await Project.find({ members: user._id }).populate('members', 'name email').populate('tasks');
    }
    return NextResponse.json({ success: true, data: projects });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

// POST /api/projects
export async function POST(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const { title, description } = await request.json();
    const project = await Project.create({
      title,
      description,
      createdBy: user._id,
      members: [user._id],
    });
    return NextResponse.json({ success: true, data: project }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
