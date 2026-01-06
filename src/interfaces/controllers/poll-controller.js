import { PollDTO } from "../../application/dtos/poll-dto.js";

export class PollController {
  constructor(pollService) {
    this.pollService = pollService;
  }

  async create(req, res) {
    const data = req.body;

    let validatedData;
    try {
      validatedData = PollDTO.validateCreate(data);
    } catch (error) {
      return res
        .status(400)
        .json({ error: error.issues.map((e) => e.message) });
    }
    try {
      const newPoll = await this.pollService.createPoll(validatedData);
      res.status(201).json(newPoll);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const polls = await this.pollService.getAllPolls();
      res.status(200).json(polls);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar enquetes" });
    }
  }

  async addVotes(req, res) {
    const { pollId } = req.params;
    const { optionId } = req.body;
    const userId = req.userId;
    if (!optionId) {
      return res.status(400).json({ error: "Id da opção é obrigatório" });
    }
    try {
      await this.pollService.addVotes(pollId, optionId, userId);
      res.status(200).json({ message: "Voto adicionado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao adicionar voto" });
    }
  }

  async closePoll(req, res) {
    const { pollId } = req.params;
    const userId = req.userId;
    try {
      await this.pollService.closePoll(pollId, userId);
      res.status(200).json({ message: "Enquete encerrada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao encerrar enquete" });
    }
  }

  async resultsPoll(req, res) {
    const { pollId } = req.params;
    const userId = req.userId;
    try {
      const results = await this.pollService.getPollResults(pollId, userId);
      res.status(200).json(results);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar resultados da enquete" });
    }
  }

  async getPollsByUser(req, res) {
    const { userId } = req.params;
    try {
      const polls = await this.pollService.getPollsByUser(userId);
      res.status(200).json(polls);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar enquetes do usuário" });
    }
  }

  async extendPoll(req, res) {
    const { pollId } = req.params;
    const { newExpectedVotes } = req.body;
    const userId = req.userId;
    if (!newExpectedVotes) {
      return res
        .status(400)
        .json({ error: "Nova quantidade esperada de votos é obrigatória" });
    }
    try {
      await this.pollService.extendPoll(pollId, userId, newExpectedVotes);
      res.status(200).json({ message: "Enquete estendida com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao estender enquete" });
    }
  }
}
