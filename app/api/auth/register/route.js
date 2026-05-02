import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { sendTokenResponse } from '@/lib/auth';

// POST /api/auth/register
export async function POST(request) {
  try {
    await connectDB();
    const { name, email, password, role } = await request.json();

    const userExists = await User.findOne({ email });
    if (userExists) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const user = await User.create({ name, email, password, role });
    return sendTokenResponse(user, 201);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
