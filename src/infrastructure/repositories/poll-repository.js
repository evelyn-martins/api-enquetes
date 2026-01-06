import crypto from "crypto";

export class PollRepository {
  constructor(db) {
    this.db = db;
  }

  async create(poll) {
    await this.db.poll.create({
      data: {
        id: poll.id,
        user_id: poll.user_id,
        title: poll.title,
        description: poll.description,
        visibility: poll.visibility,
        status: poll.status,
        expected_votes: poll.expected_votes,
        options: {
          create: poll.options.map((option) => ({
            id: crypto.randomUUID(),
            title: option.title,
          })),
        },
      },
    });
  }
  async getAll() {
    const polls = await this.db.poll.findMany({
      include: {
        options: true,
        user: true,
        votes: true,
        _count: { select: { votes: true } },
      },
    });
    return polls;
  }
  async getById(pollId) {
    const poll = await this.db.poll.findUnique({
      where: {
        id: pollId,
      },
      include: {
        _count: { select: { votes: true } },
      },
    });
    return poll;
  }

  async getOptionById(optionId) {
    const option = await this.db.option.findUnique({
      where: {
        id: optionId,
      },
    });
    return option;
  }

  async addVotes(pollId, userId, optionId) {
    await this.db.votes.create({
      data: {
        id: crypto.randomUUID(),
        poll_id: pollId,
        user_id: userId,
        option_id: optionId,
      },
    });
  }

  async hasUserVoted(pollId, userId) {
    const vote = await this.db.votes.findFirst({
      where: {
        poll_id: pollId,
        user_id: userId,
      },
    });
    return vote;
  }

  async updatePollStatus(pollId, status) {
    await this.db.poll.update({
      where: {
        id: pollId,
      },
      data: {
        status: status,
      },
    });
  }

  async getPollsByUserId(userId) {
    const polls = await this.db.poll.findMany({
      where: {
        user_id: userId,
      },
      include: {
        options: true,
        user: true,
        votes: true,
        _count: { select: { votes: true } },
      },
    });
    return polls;
  }

  async updateExpectedVotes(pollId, newExpectedVotes) {
    await this.db.poll.update({
      where: {
        id: pollId,
      },
      data: {
        expected_votes: newExpectedVotes,
      },
    });
  }
}
