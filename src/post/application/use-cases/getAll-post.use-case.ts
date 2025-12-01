/**
 * Use Case pour récupérer tous les Posts.
 */
import { Inject, Logger } from '@nestjs/common';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';
import { PostEntity } from 'src/post/domain/entities/post.entity';

export class GetAllPostUseCase {
  private readonly logger = new Logger(GetAllPostUseCase.name);

  constructor(
    @Inject("IPostRepository")
    private readonly postRepository: IPostRepository,
  ) {}

  async execute(): Promise<PostEntity[]> {
    // this.logger.log('Récupération de tous les Posts');
    try {
      const result = await this.postRepository.findAll();
      this.logger.log('Récupération réussie');
      return result;
    } catch (error) {
      this.logger.error('Erreur lors de la récupération', error.stack);
      throw error;
    }
  }
}