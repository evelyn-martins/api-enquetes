import { Router } from "express";
import { AuthController } from "../controllers/auth-controller.js";
import { AuthService } from "../../application/services/auth-service.js";
import { UserRepository } from "../../infrastructure/repositories/user-repository.js";
import { db } from "../../db/db.js";

const router = Router();

const userRepository = new UserRepository(db);
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

router.post("/login", (req, res) => authController.loginUser(req, res));

export default router;