/**
 * Use Case pour supprimer un User.
 */
import { Inject, Logger } from '@nestjs/common';
import { IUserRepository } from 'src/user/application/interfaces/user.repository.interface';

export class DeleteUserUseCase {
  private readonly logger = new Logger(DeleteUserUseCase.name);

  constructor(
    @Inject("IUserRepository")
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<void> {
    // this.logger.log(`Suppression de User id: ${id}`);
    try {
      // Vérifier l'existence de l'élément
      const existing = await this.userRepository.findById(id);
      if (!existing) {
        this.logger.warn(`User avec l'id ${id} non trouvé !`);
        throw new Error('User non trouvé');
      }
      await this.userRepository.delete(id);
      this.logger.log('Suppression réussie');
    } catch (error) {
      this.logger.error('Erreur lors de la suppression', error.stack);
      throw error;
    }
  }
}