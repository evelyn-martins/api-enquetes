import { User } from "../../domain/entities/user.js";

export class UserRepository {
  constructor(db) {
    this.db = db;
  }

  async create(user) {
    await this.db.user.create({
      data: {
        id: user.id,
        firstname: user.firstname,
        surname: user.surname,
        cpf: user.cpf,
        email: user.email,
        password: user.password,
      },
    });
  }

  async getByEmail(email) {
    const data = await this.db.user.findUnique({
      where: {
        email,
      },
    });

    if (data) {
      const user = new User(
        data.id,
        data.firstname,
        data.surname,
        data.email,
        data.password,
        data.cpf
      );
      return user;
    }

    return null;
  }
  async getByCpf(cpf) {
    const data = await this.db.user.findUnique({
      where: {
        cpf,
      },
    });

    if (data) {
      const user = new User(
        data.id,
        data.firstname,
        data.surname,
        data.email,
        data.password,
        data.cpf
      );
      return user;
    }

    return null;
  }
  async getById(id) {
    if(!id) return null;
    const data = await this.db.user.findUnique({
      where: {
        id,
      },
    });
    if (data) {
      const user = new User(
        data.id,
        data.firstname,
        data.surname,
        data.email,
        data.password,
        data.cpf
      );
      return user;
    }
    return null;
  }
  async getAll() {
    const users = await this.db.user.findMany();
    return users;
  }
}
