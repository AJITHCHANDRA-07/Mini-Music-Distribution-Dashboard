import { NextRequest, NextResponse } from 'next/server';

// Mock authentication endpoint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Validate required fields
    if (!username || !password) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Username and password are required' 
        },
        { status: 400 }
      );
    }

    // Mock authentication - any non-empty username/password works
    if (username.trim().length === 0 || password.trim().length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid credentials' 
        },
        { status: 401 }
      );
    }

    // Generate mock session data
    const sessionData = {
      user: {
        id: 1,
        username: username.trim(),
        email: `${username.trim()}@musicdist.com`,
        role: 'artist'
      },
      token: `mock_jwt_token_${Date.now()}`,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    };

    return NextResponse.json({
      success: true,
      data: sessionData,
      message: 'Login successful'
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
