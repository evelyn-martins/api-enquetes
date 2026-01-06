import crypto from "crypto";

export class Poll {
  constructor(
    id,
    user_id,
    title,
    description,
    visibility,
    status,
    expected_votes,
    options,
    image
  ) {
    if (id) {
      this.id = id;
    } else {
      this.id = crypto.randomUUID();
    }

    if (!user_id) throw Error("User ID inválido");
    if (title.length < 3) throw Error("Título inválido");
    if (description.length < 10) throw Error("Descrição inválida");
    if (!visibility) visibility = "public";
    if (!status) status = "open";
    if (!expected_votes) throw Error("Números de votos esperados inválidos");
    if (options && !Array.isArray(options)) throw Error("Opções inválidas");
    if (image && typeof image !== "string") throw Error("Imagem inválida");

    this.user_id = user_id;
    this.title = title;
    this.description = description;
    this.visibility = visibility;
    this.status = status;
    this.expected_votes = expected_votes;
    this.options = options || [];
    this.image = image;
  }
}
