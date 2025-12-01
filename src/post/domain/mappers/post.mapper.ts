
import { Injectable } from '@nestjs/common';
import { PostEntity } from 'src/post/domain/entities/post.entity';
import { CreatePostDto, UpdatePostDto } from 'src/post/application/dtos/post.dto';

 


@Injectable()
export class PostMapper {
  toDomain(data: any): PostEntity {
    return new PostEntity(
      data.id,
      data.createdAt,
      data.updatedAt,
      data.title,
      data.content,
      data.published,
      data.authorId
    );
  }

  toPersistence(dto: CreatePostDto): any {
    return {
      title: dto.title,
      content: dto.content,
      published: dto.published,
      authorId: dto.authorId,
    };
  }

  toUpdatePersistence(dto: UpdatePostDto): any {
    const data: any = {};
    if (dto.title !== undefined) data.title = dto.title;
    if (dto.content !== undefined) data.content = dto.content;
    if (dto.published !== undefined) data.published = dto.published;
    if (dto.authorId !== undefined) data.authorId = dto.authorId;
    return data;
  }
}
