import { User } from "../../domain/entities/user.js";
import bcrypt from "bcryptjs";

export class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async createUser({ firstname, surname, email, password, cpf }) {
    const existingEmail = await this.userRepository.getByEmail(email);
    if (existingEmail !== null) {
      throw new Error("Email já cadastrado");
    }

    const existingCpf = await this.userRepository.getByCpf(cpf);
    if (existingCpf !== null) {
      throw new Error("CPF já cadastrado");
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = new User(null, firstname, surname, email, hashedPassword, cpf);

    try {
      await this.userRepository.create(user);
      return user;
    } catch (error) {
      throw new Error("Não foi possível cadastrar o usuário");
    }
  }

  async getAllUsers() {
    try {
      const users = await this.userRepository.getAll();
      return users;
    } catch (error) {
      throw new Error("Não foi possível buscar os usuários");
    }
  }
}
