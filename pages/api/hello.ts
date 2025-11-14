import type { NextApiRequest, NextApiResponse } from 'next';

interface HelloResponse {
  message: string;
  timestamp: string;
  serverTime: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<HelloResponse | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return res.status(200).json({
    message: 'Hello from LogSentinel Test App! 👋',
    timestamp: new Date().toISOString(),
    serverTime: Date.now(),
  });
}

