
/**
 * PostController gère les endpoints de l'API pour l'entité Post.
 * Il utilise les cas d'utilisation (Use Cases) pour orchestrer les différentes actions métiers liées à l'entité.
 */

import { Controller, Get, Post, Body, Param, Put, Delete, Injectable } from "@nestjs/common";
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PostService } from 'src/post/infrastructure/services/post.service';
import { CreatePostDto, UpdatePostDto } from 'src/post/application/dtos/post.dto';

@Injectable()
@ApiTags('Post')
@Controller('post')
export class PostController {
  constructor(private readonly service: PostService) {}

  // 📌 Créer un post
  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  async create(
    @Body() dto: CreatePostDto,
  ) {
    return await this.service.create(dto);
  }

  // 📌 Mettre à jour un post
  @Put(':id')
  @ApiOperation({ summary: 'Update a post' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
  ) {
    return await this.service.update(id, dto);
  }

  // 📌 Récupérer un post par ID
  @Get(':id')
  @ApiOperation({ summary: 'Get a post by ID' })
  async getById(@Param('id') id: string) {
    return await this.service.getById(id);
  }

  // 📌 Récupérer tous les posts
  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  async getAll() {
    return await this.service.getAll();
  }

  // 📌 Supprimer un post
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post by ID' })
  async delete(@Param('id') id: string) {
    return await this.service.delete(id);
  }
}
