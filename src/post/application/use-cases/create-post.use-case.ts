/**
 * Use Case pour créer un Post.
 */
import { Inject, Logger } from '@nestjs/common';
import { CreatePostDto } from 'src/post/application/dtos/post.dto';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';
import { PostEntity } from 'src/post/domain/entities/post.entity';

export class CreatePostUseCase {
  private readonly logger = new Logger(CreatePostUseCase.name);

  constructor(
    @Inject("IPostRepository")
    private readonly postRepository: IPostRepository,
  ) {}

  async execute(data: CreatePostDto): Promise<PostEntity> {
    this.logger.log('Début création Post');
    try {
      const result = await this.postRepository.create(data);
      this.logger.log('Création réussie: ', result.getId());
      return result;
    } catch (error) {
      this.logger.error('Erreur lors de la création', error.stack);
      throw error;
    }
  }
}