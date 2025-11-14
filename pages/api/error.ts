/**
 * Simulates server errors for use in testing error logging by th logSentiel sdk
 * Tests: Error handling, stack trace capture
 * 
 * No wrapper needed - middleware.ts handles logging automatically
 */
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { type = 'generic' } = req.query;

  // Simulate different error types
  switch (type) {
    case 'timeout':
      await new Promise(resolve => setTimeout(resolve, 100));
      throw new Error('Simulated timeout error');
    
    case 'validation':
      throw new Error('Validation failed: Invalid input data');
    
    case 'database':
      throw new Error('Database connection failed: ECONNREFUSED');
    
    default:
      throw new Error('Internal server error: Something went wrong!');
  }
}

