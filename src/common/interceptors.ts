// Example interceptors for request/response transformation

export interface Interceptor {
  intercept(request: Request, next: () => Promise<Response>): Promise<Response>;
}

export class LoggingInterceptor implements Interceptor {
  async intercept(request: Request, next: () => Promise<Response>): Promise<Response> {
    const start = Date.now();
    const method = request.method;
    const url = request.url;

    console.log(`[${new Date().toISOString()}] ${method} ${url}`);

    const response = await next();

    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${method} ${url} - ${response.status} (${duration}ms)`);

    return response;
  }
}

export class ErrorInterceptor implements Interceptor {
  async intercept(request: Request, next: () => Promise<Response>): Promise<Response> {
    try {
      return await next();
    } catch (error) {
      console.error('Unhandled error:', error);
      return Response.json(
        {
          error: 'Internal server error',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
        { status: 500 }
      );
    }
  }
}

