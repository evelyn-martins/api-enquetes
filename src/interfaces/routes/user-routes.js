import { Router } from "express";
import { db } from "../../db/db.js";
import { UserRepository } from "../../infrastructure/repositories/user-repository.js";
import { UserService } from "../../application/services/user-service.js";
import { UserController } from "../controllers/user-controller.js";

const router = Router();

const repository = new UserRepository(db);
const service = new UserService(repository);
const controller = new UserController(service);

router.get("/", (req, res) => controller.getAll(req, res));
router.post("/register", (req, res) => controller.create(req, res));

export default router;
