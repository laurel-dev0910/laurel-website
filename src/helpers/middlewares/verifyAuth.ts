import { env } from '@/config/env';
import { HttpStatus } from '@/constants';
import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

const SECRET_KEY = env.ACCESS_TOKEN_SECRET;
export function verifyAuth(req: NextRequest) {
  const token = req.cookies.get(env.COOKIE_NAME_TOKEN!)?.value;

  if (!token) {
    return NextResponse.json({ message: 'Unauthorized: No token' }, { status: HttpStatus.UNAUTHORIZED });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    return decoded;
  } catch (error) {
    return NextResponse.json({ message: 'Unauthorized: Invalid token' }, { status: HttpStatus.UNAUTHORIZED });
  }
}
