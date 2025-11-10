export class AppService {
  getWelcomeMessage(): string {
    return 'Welcome to Bun API!';
  }

  getHealthStatus() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}

