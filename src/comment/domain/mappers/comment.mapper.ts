
import { Injectable } from '@nestjs/common';
import { CommentEntity } from 'src/comment/domain/entities/comment.entity';
import { CreateCommentDto, UpdateCommentDto } from 'src/comment/application/dtos/comment.dto';

 


@Injectable()
export class CommentMapper {
  toDomain(data: any): CommentEntity {
    return new CommentEntity(
      data.id,
      data.createdAt,
      data.updatedAt,
      data.content,
      data.postId,
      data.authorId
    );
  }

  toPersistence(dto: CreateCommentDto): any {
    return {
      content: dto.content,
      postId: dto.postId,
      authorId: dto.authorId,
    };
  }

  toUpdatePersistence(dto: UpdateCommentDto): any {
    const data: any = {};
    if (dto.content !== undefined) data.content = dto.content;
    if (dto.postId !== undefined) data.postId = dto.postId;
    if (dto.authorId !== undefined) data.authorId = dto.authorId;
    return data;
  }
}
