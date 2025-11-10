import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { Router } from "../common/router";

export class UsersModule {
  private usersController: UsersController;
  private usersService: UsersService;

  constructor() {
    this.usersService = new UsersService();
    this.usersController = new UsersController(this.usersService);
  }

  registerRoutes(router: Router) {
    router.get(
      "/users",
      this.usersController.findAll.bind(this.usersController)
    );
    router.get(
      "/users/:id",
      this.usersController.findOne.bind(this.usersController)
    );
    router.post(
      "/users",
      this.usersController.create.bind(this.usersController)
    );
    router.put(
      "/users/:id",
      this.usersController.update.bind(this.usersController)
    );
    router.delete(
      "/users/:id",
      this.usersController.remove.bind(this.usersController)
    );
  }
}
