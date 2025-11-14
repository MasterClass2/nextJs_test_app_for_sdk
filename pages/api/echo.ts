/**
 * Echoes back the request body givem to it in the request
 * Tests: how the sdk handles large bodies and also body sanitization
 * 
 * No wrapper needed; middleware.ts handles logging automatically
 */
import type { NextApiRequest, NextApiResponse } from 'next';

interface EchoResponse {
  echo: any;
  bodySize: number;
  timestamp: string;
  headers: {
    contentType: string | undefined;
    contentLength: string | undefined;
  };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<EchoResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const receivedBody = req.body;

  return res.status(200).json({
    echo: receivedBody,
    bodySize: JSON.stringify(receivedBody).length,
    timestamp: new Date().toISOString(),
    headers: {
      contentType: req.headers['content-type'],
      contentLength: req.headers['content-length'],
    },
  });
}

