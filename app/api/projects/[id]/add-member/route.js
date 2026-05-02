import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Project from '@/lib/models/Project';
import User from '@/lib/models/User';
import { authenticate, requireAdmin } from '@/lib/auth';

// POST /api/projects/[id]/add-member
export async function POST(request, { params }) {
  const { user, error } = await authenticate(request);
  if (error) return error;
  const adminError = requireAdmin(user);
  if (adminError) return adminError;

  try {
    await connectDB();
    const { email } = await request.json();

    const member = await User.findOne({ email });
    if (!member) return NextResponse.json({ message: 'User not found' }, { status: 404 });

    const project = await Project.findById(params.id);
    if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });

    if (project.members.includes(member._id)) {
      return NextResponse.json({ message: 'User already in project' }, { status: 400 });
    }

    project.members.push(member._id);
    await project.save();

    member.projects.push(project._id);
    await member.save();

    return NextResponse.json({ success: true, data: project });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
