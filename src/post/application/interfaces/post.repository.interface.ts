import { CreatePostDto, UpdatePostDto } from 'src/post/application/dtos/post.dto';
import { PostEntity } from 'src/post/domain/entities/post.entity';

export interface IPostRepository {
  create(data: CreatePostDto): Promise<PostEntity>;
  findById(id: string): Promise<PostEntity | null>;
  findAll(): Promise<PostEntity[]>;
  update(id: string, data: UpdatePostDto): Promise<PostEntity | null>;
  delete(id: string): Promise<void>;
}