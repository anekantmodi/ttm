import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { authenticate } from '@/lib/auth';

// GET /api/auth/me
export async function GET(request) {
  const { user, error } = await authenticate(request);
  if (error) return error;

  try {
    await connectDB();
    const fullUser = await User.findById(user._id);
    return NextResponse.json({ success: true, data: fullUser });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
