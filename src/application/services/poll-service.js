import { Poll } from "../../domain/entities/poll.js";

export class PollService {
  constructor(pollRepository, userRepository) {
    this.pollRepository = pollRepository;
    this.userRepository = userRepository;
  }

  async createPoll(pollData) {
    const existingUser = await this.userRepository.getById(pollData.user_id);
    if (existingUser == null) {
      throw new Error("Usuário não cadastrado");
    }

    const poll = new Poll(
      null,
      pollData.user_id,
      pollData.title,
      pollData.description,
      pollData.visibility,
      pollData.status,
      pollData.expected_votes,
      pollData.options
    );

    try {
      await this.pollRepository.create(poll);
      return poll;
    } catch (error) {
      throw new Error("Não foi possível cadastrar a enquete");
    }
  }
  async getAllPolls() {
    try {
      const polls = await this.pollRepository.getAll();
      return polls;
    } catch (error) {
      throw new Error("Não foi possível buscar as enquetes");
    }
  }

  async addVotes(pollId, optionId, userId) {
    const poll = await this.pollRepository.getById(pollId);
    if (poll == null) {
      throw new Error("Enquete não encontrada");
    }

    const option = await this.pollRepository.getOptionById(optionId);
    if (option == null || option.poll_id !== pollId) {
      throw new Error("Opção não encontrada para esta enquete");
    }

    const voted = await this.pollRepository.hasUserVoted(pollId, userId);
    if (voted !== null) {
      throw new Error("Usuário já votou nesta enquete");
    }

    const now = new Date();

    if (now < poll.startAt) {
      throw new Error("Enquete ainda não foi iniciada");
    }

    if (poll.status === "closed") {
      throw new Error("Enquete está encerrada");
    }

    if (poll._count.votes >= poll.expected_votes) {
      throw new Error("Número máximo de votos atingido");
    }

    try {
      await this.pollRepository.addVotes(pollId, userId, optionId);
      const updatePoll = await this.pollRepository.getById(pollId);
      if (updatePoll._count.votes >= poll.expected_votes) {
        await this.pollRepository.updatePollStatus(pollId, "closed");
      }
    } catch (error) {
      throw new Error("Não foi possível adicionar o voto");
    }
  }

  async closePoll(pollId, userId) {
    const poll = await this.pollRepository.getById(pollId);
    if (poll == null) {
      throw new Error("Enquete não encontrada");
    }
    if (poll.user_id !== userId) {
      throw new Error("Usuário não autorizado a encerrar esta enquete");
    }
    try {
      await this.pollRepository.updatePollStatus(pollId, "closed");
    } catch (error) {
      throw new Error("Não foi possível encerrar a enquete");
    }
  }

  async getPollResults(pollId, userId) {
    const poll = await this.pollRepository.getById(pollId);
    if (poll == null) {
      throw new Error("Enquete não encontrada");
    }

    if (poll.user_id !== userId && poll.visibility === "private") {
      throw new Error(
        "Usuário não autorizado a ver os resultados desta enquete"
      );
    }

    return { Status: poll.status, Votes: poll._count.votes };
  }

  async getPollsByUser(userId) {
    const existingUser = await this.userRepository.getById(userId);
    if (existingUser == null) {
      throw new Error("Usuário não cadastrado");
    }

    try {
      const polls = await this.pollRepository.getPollsByUserId(userId);
      return polls;
    } catch (error) {
      throw new Error("Não foi possível buscar as enquetes do usuário");
    }
  }

  async extendPoll(pollId, userId, newExpectedVotes) {
    const poll = await this.pollRepository.getById(pollId);
    if (poll == null) {
      throw new Error("Enquete não encontrada");
    }

    if (poll.user_id !== userId) {
      throw new Error("Usuário não autorizado a estender esta enquete");
    }
    if (newExpectedVotes <= poll.expected_votes) {
      throw new Error(
        "O novo número esperado de votos deve ser maior que o atual"
      );
    }
    try {
      await this.pollRepository.updateExpectedVotes(pollId, newExpectedVotes);
    } catch (error) {
      throw new Error("Não foi possível estender a enquete");
    }
  }
}
