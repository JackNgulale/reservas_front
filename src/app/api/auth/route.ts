import { AuthResponse } from '@/types';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Mock authentication - replace with your actual API call
    if (email && password) {
      const mockUser: AuthResponse = {
        token: 'mock-jwt-token',
        user: {
          id: '1',
          email,
          name: email.split('@')[0],
          type: email.includes('provider') ? 'provider' : 'client',
          balance: 1000,
        }
      };

      return NextResponse.json(mockUser);
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}