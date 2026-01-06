import { Router } from "express";
import { db } from "../../db/db.js";
import { PollRepository } from "../../infrastructure/repositories/poll-repository.js";
import { UserRepository } from "../../infrastructure/repositories/user-repository.js";
import { PollService } from "../../application/services/poll-service.js";
import { PollController } from "../controllers/poll-controller.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const router = Router();

const pollRepository = new PollRepository(db);
const userRepository = new UserRepository(db);
const pollService = new PollService(pollRepository, userRepository);
const pollController = new PollController(pollService);

router.get("/", authMiddleware, (req, res) => pollController.getAll(req, res));
router.post("/", authMiddleware, (req, res) => pollController.create(req, res));
router.post("/:pollId/votes", authMiddleware, (req, res) => pollController.addVotes(req, res));
router.post("/:pollId/close", authMiddleware, (req, res) => pollController.closePoll(req, res));
router.get("/:pollId/results", authMiddleware, (req, res) => pollController.resultsPoll(req, res));
router.get("/user/:userId", authMiddleware, (req, res) => pollController.getPollsByUser(req, res));
router.patch("/:pollId/extend", authMiddleware, (req, res) => pollController.extendPoll(req, res));

export default router;