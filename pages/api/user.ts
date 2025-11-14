/**
 * Creates random users without database persistence
 * Tests: POST requests, request body parsing, response body capture by the sdk
 */
import type { NextApiRequest, NextApiResponse } from 'next';

interface CreateUserRequest {
  name?: string;
  email?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
}

interface UserResponse {
  success: boolean;
  user: User;
  message: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<UserResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email } = req.body as CreateUserRequest;

  // Generate random user data (no database needed)
  const user: User = {
    id: `user_${Math.random().toString(36).substr(2, 9)}`,
    name: name || `User_${Math.floor(Math.random() * 1000)}`,
    email: email || `user${Math.floor(Math.random() * 1000)}@test.com`,
    createdAt: new Date().toISOString(),
    role: ['admin', 'user', 'moderator'][Math.floor(Math.random() * 3)],
  };

  return res.status(201).json({
    success: true,
    user,
    message: 'User created successfully (in-memory only)',
  });
}

