import { UsersService } from "./users.service";

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  async findAll(): Promise<Response> {
    const users = this.usersService.findAll();
    return Response.json(users);
  }

  async findOne(
    request: Request,
    params?: Record<string, string>
  ): Promise<Response> {
    const id = params?.id;
    if (!id) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    const user = this.usersService.findOne(id);
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json(user);
  }

  async create(request: Request): Promise<Response> {
    try {
      const body = await request.json();
      const user = this.usersService.create(body);
      return Response.json(user, { status: 201 });
    } catch (error) {
      return Response.json({ error: "Invalid request body" }, { status: 400 });
    }
  }

  async update(
    request: Request,
    params?: Record<string, string>
  ): Promise<Response> {
    const id = params?.id;
    if (!id) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    try {
      const body = await request.json();
      const user = this.usersService.update(id, body);
      if (!user) {
        return Response.json({ error: "User not found" }, { status: 404 });
      }
      return Response.json(user);
    } catch (error) {
      return Response.json({ error: "Invalid request body" }, { status: 400 });
    }
  }

  async remove(
    request: Request,
    params?: Record<string, string>
  ): Promise<Response> {
    const id = params?.id;
    if (!id) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    const deleted = this.usersService.remove(id);
    if (!deleted) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json({ message: "User deleted successfully" });
  }
}
