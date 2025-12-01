
import { IsOptional, IsString, IsEnum, IsInt, IsBoolean, IsDate, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';




export class CreatePostDto {
@ApiProperty({ example: "Product Title"})
  @IsString()
  title: string;

@ApiProperty({ example: "post_content"})
  @IsString()
  content: string;

@ApiProperty({ example: true})
  @IsBoolean()
  published: boolean;

@ApiProperty({ example: "550e8400-e29b-41d4-a716-446655440000"})
  @IsString()
  authorId: string;

   // Ajustez le rôle si nécessaire.
   
}

export class UpdatePostDto {
@ApiPropertyOptional({ example: "Product Title" })
  @IsString()
  title?: string;

@ApiPropertyOptional({ example: "post_content" })
  @IsString()
  content?: string;

@ApiPropertyOptional({ example: true })
  @IsBoolean()
  published?: boolean;

@ApiPropertyOptional({ example: "550e8400-e29b-41d4-a716-446655440000" })
  @IsString()
  authorId?: string;

   
}
