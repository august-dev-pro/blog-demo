
import { IsOptional, IsString, IsEnum, IsInt, IsBoolean, IsDate, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';




export class CreateCommentDto {
@ApiProperty({ example: "comment_content"})
  @IsString()
  content: string;

@ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000"})
  @IsString()
  postId: string;

@ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000"})
  @IsString()
  authorId: string;

   // Ajustez le rôle si nécessaire.
   
}

export class UpdateCommentDto {
@ApiPropertyOptional({ example: "comment_content" })
  @IsString()
  content?: string;

@ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsString()
  postId?: string;

@ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsString()
  authorId?: string;

   
}
