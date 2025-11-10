// Middleware utilities

export type Middleware = (request: Request, next: () => Promise<Response>) => Promise<Response>;

export function corsMiddleware(allowedOrigins: string[] = ['*']): Middleware {
  return async (request: Request, next: () => Promise<Response>) => {
    const origin = request.headers.get('origin');
    const response = await next();

    if (allowedOrigins.includes('*') || (origin && allowedOrigins.includes(origin))) {
      response.headers.set('Access-Control-Allow-Origin', origin || '*');
      response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: response.headers });
    }

    return response;
  };
}

export function jsonBodyParser(): Middleware {
  return async (request: Request, next: () => Promise<Response>) => {
    if (request.headers.get('content-type')?.includes('application/json')) {
      try {
        const body = await request.json();
        (request as any).parsedBody = body;
      } catch (error) {
        // Ignore parsing errors, let handlers deal with it
      }
    }
    return next();
  };
}

