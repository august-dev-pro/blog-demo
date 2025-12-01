/**
 * CommentEntity représente l'entité principale de Comment dans le domaine.
 * Elle contient les propriétés de base nécessaires à la gestion des données liées à Comment.
 */
export class CommentEntity {
  constructor(
    /**
     * L'identifiant unique de l'entité.
 * Utilisé pour retrouver de manière unique un enregistrement dans la base de données.
 *
 * Exemple : '123e4567-e89b-12d3-a456-426614174000'
     */
    private readonly id: string
,
    /**
     * La date de création de l'entité.
 * Définie lors de la création et ne change pas.
 *
 * Exemple : new Date('2022-01-01T10:00:00Z')
     */
    private readonly createdAt: Date
,
    /**
     * La date de dernière mise à jour de l'entité.
 * Mise à jour à chaque modification.
 *
 * Exemple : new Date('2022-02-01T15:00:00Z')
     */
    private readonly updatedAt: Date
,
    /**
     * Champ content
     */
    private readonly content: string
,
    /**
     * Champ postId
     */
    private readonly postId: string
,
    /**
     * Champ authorId
     */
    private readonly authorId: string
,
  ) {
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.content = content;
    this.postId = postId;
    this.authorId = authorId;
  }

  getId(): string
 {
    return this.id;
  }

  getCreatedAt(): Date
 {
    return this.createdAt;
  }

  getUpdatedAt(): Date
 {
    return this.updatedAt;
  }

  getContent(): string
 {
    return this.content;
  }

  getPostId(): string
 {
    return this.postId;
  }

  getAuthorId(): string
 {
    return this.authorId;
  }

  toJSON() {
    return {
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      content: this.content,
      postId: this.postId,
      authorId: this.authorId,
    };
  }
}
