import crypto from "crypto";
import bcrypt from "bcryptjs";

export class User {
  constructor(id, firstname, surname, email, password, cpf) {
    if (id) {
      this.id = id;
    } else {
      this.id = crypto.randomUUID();
    }

    if (firstname.length < 3) throw Error("Nome inválido");
    if (surname.length < 3) throw Error("Sobrenome inválido");
    if (!email.includes("@")) throw Error("Email inválido");
    if (password.length < 8) throw Error("Senha inválida");
    if (cpf.length < 11) throw Error("CPF inválido");

    this.firstname = firstname;
    this.surname = surname;
    this.email = email;
    this.password = password;
    this.cpf = cpf;
  }

  async checkPassword(password) {
    return await bcrypt.compare(password, this.password);
  }
}
