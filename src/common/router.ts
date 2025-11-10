type RouteHandler = (request: Request, params?: Record<string, string>) => Promise<Response> | Response;

interface Route {
  method: string;
  path: string;
  handler: RouteHandler;
  pattern: RegExp;
  paramNames: string[];
}

export class Router {
  private routes: Route[] = [];

  private parsePath(path: string): { pattern: RegExp; paramNames: string[] } {
    const paramNames: string[] = [];
    const patternString = path
      .replace(/:(\w+)/g, (_, paramName) => {
        paramNames.push(paramName);
        return '([^/]+)';
      })
      .replace(/\*/g, '.*');

    return {
      pattern: new RegExp(`^${patternString}$`),
      paramNames,
    };
  }

  private matchRoute(method: string, pathname: string): { route: Route; params: Record<string, string> } | null {
    for (const route of this.routes) {
      if (route.method !== method) continue;

      const match = pathname.match(route.pattern);
      if (match) {
        const params: Record<string, string> = {};
        route.paramNames.forEach((name, index) => {
          params[name] = match[index + 1];
        });
        return { route, params };
      }
    }
    return null;
  }

  get(path: string, handler: RouteHandler) {
    const { pattern, paramNames } = this.parsePath(path);
    this.routes.push({ method: 'GET', path, handler, pattern, paramNames });
  }

  post(path: string, handler: RouteHandler) {
    const { pattern, paramNames } = this.parsePath(path);
    this.routes.push({ method: 'POST', path, handler, pattern, paramNames });
  }

  put(path: string, handler: RouteHandler) {
    const { pattern, paramNames } = this.parsePath(path);
    this.routes.push({ method: 'PUT', path, handler, pattern, paramNames });
  }

  patch(path: string, handler: RouteHandler) {
    const { pattern, paramNames } = this.parsePath(path);
    this.routes.push({ method: 'PATCH', path, handler, pattern, paramNames });
  }

  delete(path: string, handler: RouteHandler) {
    const { pattern, paramNames } = this.parsePath(path);
    this.routes.push({ method: 'DELETE', path, handler, pattern, paramNames });
  }

  async handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const method = request.method;
    const pathname = url.pathname;

    const match = this.matchRoute(method, pathname);
    if (match) {
      try {
        return await match.route.handler(request, match.params);
      } catch (error) {
        console.error('Route handler error:', error);
        return Response.json(
          { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
          { status: 500 }
        );
      }
    }

    return Response.json({ error: 'Not found' }, { status: 404 });
  }
}

