import zod from "zod";

export const PollDtoSchema = zod.object({
  id: zod.string(),
  user_id: zod.string(),
  title: zod.string(),
  description: zod.string(),
  visibility: zod.string(),
  status: zod.string(),
  expected_votes: zod.number(),
  startAt: zod.date(),
  options: zod.array(
    zod.object({
      id: zod.string(),
      poll_id: zod.string(),
      title: zod.string(),
    })
  ),
});

export const CreatePollSchema = zod.object({
  user_id: zod.string().min(1, "ID do usuário inválido"),
  title: zod.string().min(3, "Título inválido"),
  description: zod.string().min(10, "Descrição inválida"),
  visibility: zod.string().optional(),
  status: zod.string().optional(),
  expected_votes: zod.number().min(1, "Número de votos esperados inválido"),
  options: zod
    .array(
      zod.object({ title: zod.string().min(1, "Título da opção inválido") })
    )
    .min(2, "Deve haver ao menos duas opções"),
});

export class PollDTO {
  static toDto(poll) {
    return PollDtoSchema.parse({
      id: poll.id,
      user_id: poll.user_id,
      title: poll.title,
      description: poll.description,
      visibility: poll.visibility,
      status: poll.status,
      expected_votes: poll.expected_votes,
      startAt: poll.startAt,
      options: poll.options,
    });
  }

  static validateCreate(data) {
    return CreatePollSchema.parse(data);
  }
}
