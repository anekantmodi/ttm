import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { authenticate } from '@/lib/auth';

// GET /api/auth/users  (any authenticated user — admin check can be added if needed)
export async function GET(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    const users = await User.find({}).select('-password');
    return NextResponse.json({ success: true, data: users });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
