import { UserDto } from "../../application/dtos/user-dto.js";

export class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  async create(req, res) {
    const data = req.body;

    let validatedData;
    try {
      validatedData = UserDto.validateCreate(data);
    } catch (error) {
      return res.status(400).json({ error: error.issues.map(e => e.message) });
    }

    try {
      const newUser = await this.userService.createUser(validatedData);
      res.status(201).json(newUser);
    } catch (error) {
      res.status(500).json({ error: "Erro ao cadastrar usuário" });
    }
  }
  async getAll(req, res) {
    try {
      const users = await this.userService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar usuários" });
    }
  }
}
