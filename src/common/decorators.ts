// Example decorators for future use
// These can be extended to add metadata to classes and methods

export function Controller(path: string) {
  return function (target: any) {
    target.prototype.basePath = path;
  };
}

export function Get(path?: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    if (!target.routes) {
      target.routes = [];
    }
    target.routes.push({
      method: 'GET',
      path: path || '',
      handler: propertyKey,
    });
  };
}

export function Post(path?: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    if (!target.routes) {
      target.routes = [];
    }
    target.routes.push({
      method: 'POST',
      path: path || '',
      handler: propertyKey,
    });
  };
}

export function Injectable() {
  return function (target: any) {
    // Mark class as injectable
    target.prototype.__injectable = true;
  };
}

