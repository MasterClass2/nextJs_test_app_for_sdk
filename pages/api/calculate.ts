/**
 * Performs arithmetic operations
 * Tests: Query parameters, computation logging, validation
 * 
 * No wrapper needed coz middleware.ts handles logging automatically
 */
import type { NextApiRequest, NextApiResponse } from 'next';

interface CalculationResponse {
  operation: string;
  input: { a: number; b: number };
  result: number;
  formula: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CalculationResponse | { error: string; supported?: string[] }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { operation, a, b } = req.query;

  const numA = parseFloat(a as string);
  const numB = parseFloat(b as string);

  if (isNaN(numA) || isNaN(numB)) {
    return res.status(400).json({
      error: 'Invalid numbers provided',
    });
  }

  let result: number;
  let operationName: string;

  switch (operation) {
    case 'add':
      result = numA + numB;
      operationName = 'Addition';
      break;
    case 'subtract':
      result = numA - numB;
      operationName = 'Subtraction';
      break;
    case 'multiply':
      result = numA * numB;
      operationName = 'Multiplication';
      break;
    case 'divide':
      if (numB === 0) {
        return res.status(400).json({ error: 'Division by zero' });
      }
      result = numA / numB;
      operationName = 'Division';
      break;
    default:
      return res.status(400).json({
        error: 'Invalid operation',
        supported: ['add', 'subtract', 'multiply', 'divide'],
      });
  }

  return res.status(200).json({
    operation: operationName,
    input: { a: numA, b: numB },
    result,
    formula: `${numA} ${operation} ${numB} = ${result}`,
  });
}

