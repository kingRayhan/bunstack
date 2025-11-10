import { AppService } from './app.service';

export class AppController {
  constructor(private readonly appService: AppService) {}

  async getRoot(): Promise<Response> {
    const message = this.appService.getWelcomeMessage();
    return Response.json({ message });
  }

  async getHealth(): Promise<Response> {
    const health = this.appService.getHealthStatus();
    return Response.json(health);
  }
}

