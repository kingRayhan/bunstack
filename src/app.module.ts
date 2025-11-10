import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { UsersModule } from "./users/users.module";
import { Router } from "./common/router";

export class AppModule {
  private router: Router;
  private appController: AppController;
  private appService: AppService;
  private usersModule: UsersModule;

  constructor() {
    this.router = new Router();
    this.appService = new AppService();
    this.appController = new AppController(this.appService);
    this.usersModule = new UsersModule();
  }

  async initialize() {
    // Register app routes
    this.router.get("/", this.appController.getRoot.bind(this.appController));
    this.router.get(
      "/health",
      this.appController.getHealth.bind(this.appController)
    );

    // Register module routes
    this.usersModule.registerRoutes(this.router);
  }

  async handleRequest(request: Request): Promise<Response> {
    return this.router.handle(request);
  }
}
