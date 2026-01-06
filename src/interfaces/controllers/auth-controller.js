import { AuthDto } from "../../application/dtos/auth-dto.js";

export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  async loginUser(req, res) {
    const { email, password } = req.body;

    let validatedData;
    try {
      validatedData = AuthDto.validateLogin({ email, password });
    } catch (error) {
      return res
        .status(400)
        .json({ error: error.issues.map((e) => e.message) });
    }

    try {
      const token = await this.authService.login(validatedData.email, validatedData.password);
      res.status(200).json({ token });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
