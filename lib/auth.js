import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from './db';
import User from './models/User';

/**
 * Verifies the Bearer token from the Authorization header.
 * Returns { user } on success or a NextResponse error on failure.
 */
export async function authenticate(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { error: NextResponse.json({ message: 'Not authorized' }, { status: 401 }) };
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    await connectDB();
    const user = await User.findById(decoded.id);
    if (!user) {
      return { error: NextResponse.json({ message: 'User not found' }, { status: 401 }) };
    }
    return { user };
  } catch {
    return { error: NextResponse.json({ message: 'Not authorized' }, { status: 401 }) };
  }
}

/** Helper to require admin role after authenticate() */
export function requireAdmin(user) {
  if (user.role !== 'admin') {
    return NextResponse.json({ message: 'Admin role required' }, { status: 403 });
  }
  return null;
}

/** Signs a JWT and returns a standard token response */
export function sendTokenResponse(user, status = 200) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
  return NextResponse.json(
    {
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    },
    { status }
  );
}
