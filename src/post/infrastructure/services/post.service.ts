import { Injectable } from '@nestjs/common';
import { CreatePostUseCase } from 'src/post/application/use-cases/create-post.use-case';
import { UpdatePostUseCase } from 'src/post/application/use-cases/update-post.use-case';
import { GetByIdPostUseCase } from 'src/post/application/use-cases/getById-post.use-case';
import { GetAllPostUseCase } from 'src/post/application/use-cases/getAll-post.use-case';
import { DeletePostUseCase } from 'src/post/application/use-cases/delete-post.use-case';
import { CreatePostDto, UpdatePostDto } from 'src/post/application/dtos/post.dto';
import { PostEntity } from 'src/post/domain/entities/post.entity';

@Injectable()
export class PostService {
  constructor(
    private readonly createUseCase: CreatePostUseCase,
    private readonly updateUseCase: UpdatePostUseCase,
    private readonly getByIdUseCase: GetByIdPostUseCase,
    private readonly getAllUseCase: GetAllPostUseCase,
    private readonly deleteUseCase: DeletePostUseCase,
  ) {}

  async create(dto: CreatePostDto): Promise<PostEntity> {
    return await this.createUseCase.execute(dto);
  }
  async update(id: string, dto: UpdatePostDto): Promise<PostEntity | null> {
    return await this.updateUseCase.execute(id, dto);
  }
  async getById(id: string): Promise<PostEntity | null> {
    return await this.getByIdUseCase.execute(id);
  }
  async getAll(): Promise<PostEntity[]> {
    return await this.getAllUseCase.execute();
  }
  async delete(id: string): Promise<void> {
    return await this.deleteUseCase.execute(id);
  }
}