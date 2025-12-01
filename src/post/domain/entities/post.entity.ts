/**
 * PostEntity représente l'entité principale de Post dans le domaine.
 * Elle contient les propriétés de base nécessaires à la gestion des données liées à Post.
 */
export class PostEntity {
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
     * Champ title
     */
    private readonly title: string
,
    /**
     * Champ content
     */
    private readonly content: string
,
    /**
     * Champ published
     */
    private readonly published: boolean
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
    this.title = title;
    this.content = content;
    this.published = published;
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

  getTitle(): string
 {
    return this.title;
  }

  getContent(): string
 {
    return this.content;
  }

  getPublished(): boolean
 {
    return this.published;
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
      title: this.title,
      content: this.content,
      published: this.published,
      authorId: this.authorId,
    };
  }
}
