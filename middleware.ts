/**
 * LogSentinel Middleware for Next.js Pages Router
 * 
 * This middleware wraps ALL API routes for the app, (and forms actually the basis of incorporation of the sdk in any nextjs app), and captures request/response metadata.
 * Configuration is done via environment variables in .env
 * 
 * Optional: Configure route filtering by setting LOGSENTINEL_INCLUDE_ROUTES or LOGSENTINEL_EXCLUDE_ROUTES in the .env file
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Import SDK from local development path (i have not published the sdk as a package yet)
// When published, this will be: import { logSentinelMiddleware } from 'logsentinel-nextjs';
// const logSentinelMiddleware = require('c:/DevEliakim/FINALS/SDKs/nextjs/logsentinel-nextjs/src/middleware').logSentinelMiddleware;
// import { logSentinelMiddleware } from '../logsentinel-nextjs/src/index';
// import { logSentinelMiddleware } from 'c:/DevEliakim/FINALS/SDKs/nextjs/logsentinel-nextjs/src/middleware';

// now it is published!!
import { logSentinelMiddleware } from "logsentinel-nextjs";
export function middleware(request: NextRequest) {
  // Optional route filtering based on environment variables
  const includeRoutes = process.env.LOGSENTINEL_INCLUDE_ROUTES?.split(',').map(r => r.trim());
  const excludeRoutes = process.env.LOGSENTINEL_EXCLUDE_ROUTES?.split(',').map(r => r.trim());

  const pathname = request.nextUrl.pathname;

  // If include routes are specified, only log those routes
  if (includeRoutes && includeRoutes.length > 0) {
    const shouldInclude = includeRoutes.some(route => {
      // Convert Next.js pattern to regex: /api/:path* -> /api/.*
      const pattern = route.replace(':path*', '.*');
      return new RegExp(`^${pattern}$`).test(pathname);
    });

    if (!shouldInclude) {
      return NextResponse.next();
    }
  }

  // If exclude routes are specified, skip those routes
  if (excludeRoutes && excludeRoutes.length > 0) {
    const shouldExclude = excludeRoutes.some(route => {
      const pattern = route.replace(':path*', '.*');
      return new RegExp(`^${pattern}$`).test(pathname);
    });

    if (shouldExclude) {
      return NextResponse.next();
    }
  }

  // Call the LogSentinel middleware to capture and log the request/response
  return logSentinelMiddleware(request);
}

// Configure which routes this middleware runs on
// By default, it captures all API routes
export const config = {
  matcher: '/api/:path*',
};
