/**
 * Use Case pour supprimer un Post.
 */
import { Inject, Logger } from '@nestjs/common';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';

export class DeletePostUseCase {
  private readonly logger = new Logger(DeletePostUseCase.name);

  constructor(
    @Inject("IPostRepository")
    private readonly postRepository: IPostRepository,
  ) {}

  async execute(id: string): Promise<void> {
    // this.logger.log(`Suppression de Post id: ${id}`);
    try {
      // Vérifier l'existence de l'élément
      const existing = await this.postRepository.findById(id);
      if (!existing) {
        this.logger.warn(`Post avec l'id ${id} non trouvé !`);
        throw new Error('Post non trouvé');
      }
      await this.postRepository.delete(id);
      this.logger.log('Suppression réussie');
    } catch (error) {
      this.logger.error('Erreur lors de la suppression', error.stack);
      throw error;
    }
  }
}