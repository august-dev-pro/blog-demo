/**
 * UserEntity représente l'entité principale de User dans le domaine.
 * Elle contient les propriétés de base nécessaires à la gestion des données liées à User.
 */
export class UserEntity {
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
     * Champ email
     */
    private readonly email: string
,
    /**
     * Champ password
     */
    private readonly password: string
,
    /**
     * Champ username
     */
    private readonly username: string
,
    /**
     * Champ isActive
     */
    private readonly isActive: boolean
,
  ) {
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.email = email;
    this.password = password;
    this.username = username;
    this.isActive = isActive;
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

  getEmail(): string
 {
    return this.email;
  }

  getPassword(): string
 {
    return this.password;
  }

  getUsername(): string
 {
    return this.username;
  }

  getIsActive(): boolean
 {
    return this.isActive;
  }

  toJSON() {
    return {
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      email: this.email,
      password: this.password,
      username: this.username,
      isActive: this.isActive,
    };
  }
}
