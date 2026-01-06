import zod from "zod";

export const AuthDtoSchema = zod.object({
  email: zod.string().email("Email inválido"),
  password: zod.string().min(8, "Senha inválida"),
});

export class AuthDto {
  static validateLogin(data) {
    return AuthDtoSchema.parse(data);
  }
}
