/**
 * PostModule est le module principal qui gère l'entité Post.
 * Il regroupe tous les composants nécessaires pour traiter cette entité :
 * - Contrôleur
 * - Repository
 * - Use Cases
 * - Mapper
 * - Service
 */
import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { PostService } from 'src/post/infrastructure/services/post.service';
import { PostController } from 'src/post/presentation/controllers/post.controller';
import { PostRepository } from 'src/post/infrastructure/repositories/post.repository';
import { CreatePostUseCase } from 'src/post/application/use-cases/create-post.use-case';
import { UpdatePostUseCase } from 'src/post/application/use-cases/update-post.use-case';
import { GetByIdPostUseCase } from 'src/post/application/use-cases/getById-post.use-case';
import { GetAllPostUseCase } from 'src/post/application/use-cases/getAll-post.use-case';
import { DeletePostUseCase } from 'src/post/application/use-cases/delete-post.use-case';
import { PostMapper } from 'src/post/domain/mappers/post.mapper';

@Module({
  imports: [
    
  ],
  controllers: [
    PostController
  ],
  providers: [
    PrismaService,
    {
        provide: 'IPostRepository',
        useClass: PostRepository,
        },
    PostService,
    PostRepository,
    CreatePostUseCase,
    UpdatePostUseCase,
    GetByIdPostUseCase,
    GetAllPostUseCase,
    DeletePostUseCase,
    PostMapper
  ],
  exports: [
    PostService, 'IPostRepository'
  ]
})
export class PostModule {}