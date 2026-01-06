import { encode } from "../../utils/jwt/jwt-encode.js";

export class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  async login(email, password) {
    const user = await this.userRepository.getByEmail(email);
    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const passwordMatch = await user.checkPassword(password);
    if (!passwordMatch) {
      throw new Error("Senha incorreta");
    }

    const jwt = encode({ userId: user.id, email: user.email });
    return {jwt, username: user.firstname};
  }
}
