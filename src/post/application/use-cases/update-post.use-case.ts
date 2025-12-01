/**
 * Use Case pour mettre à jour un Post existant.
 */
import { Inject, Logger } from '@nestjs/common';
import { UpdatePostDto } from 'src/post/application/dtos/post.dto';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';
import { PostEntity } from 'src/post/domain/entities/post.entity';

export class UpdatePostUseCase {
  private readonly logger = new Logger(UpdatePostUseCase.name);

  constructor(
    @Inject("IPostRepository")
    private readonly postRepository: IPostRepository,
  ) {}

  async execute(id: string, data: UpdatePostDto): Promise<PostEntity | null> {
    // this.logger.log(`Mise à jour de Post id: ${id}`);

    try {
      // Vérifier l'existence de l'élément
      const existing = await this.postRepository.findById(id);
      if (!existing) {
        this.logger.warn(`Post avec l'id ${id} non trouvé pour la mise à jour`);
        throw new Error('Post non trouvé');
      }
      const result = await this.postRepository.update(id, data);
      this.logger.log('Mise à jour réussie');
      return result;
    } catch (error) {
      this.logger.error('Erreur lors de la mise à jour', error.stack);
      throw error;
    }
  }
}