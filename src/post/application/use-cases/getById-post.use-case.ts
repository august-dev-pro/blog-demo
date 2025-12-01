/**
 * Use Case pour récupérer un Post par son ID.
 */
import { Inject, Logger } from '@nestjs/common';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';
import { PostEntity } from 'src/post/domain/entities/post.entity';

export class GetByIdPostUseCase {
  private readonly logger = new Logger(GetByIdPostUseCase.name);

  constructor(
    @Inject("IPostRepository")
    private readonly postRepository: IPostRepository,
  ) {}

  async execute(id: string): Promise<PostEntity | null> {
    // this.logger.log(`Recherche de Post par id: ${id}`);
    try {
      const result = await this.postRepository.findById(id);
      this.logger.log('Recherche réussie');
      return result;
    } catch (error) {
      this.logger.error('Erreur lors de la recherche', error.stack);
      throw error;
    }
  }
}