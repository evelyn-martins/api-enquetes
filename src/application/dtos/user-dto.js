import zod from "zod";

export const UserDtoSchema = zod.object({
  id: zod.string(),
  firstname: zod.string(),
  surname: zod.string(),
  email: zod.string().email(),
  password: zod.string(),
  cpf: zod.string(),
  createdAt: zod.date(),
  updatedAt: zod.date(),
});

export const CreateUserSchema = zod.object({
  firstname: zod.string().min(3, "Nome inválido"),
  surname: zod.string().min(3, "Sobrenome inválido"),
  email: zod.string().email("Email inválido"),
  password: zod.string().min(8, "Senha inválida"),
  cpf: zod.string().min(11, "CPF inválido"),
});

export class UserDto {
  static toDto(user) {
    return UserDtoSchema.parse({
      id: user.id,
      firstname: user.firstname,
      surname: user.surname,
      email: user.email,
      password: user.password,
      cpf: user.cpf,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static validateCreate(data) {
    return CreateUserSchema.parse(data);
  }
}
