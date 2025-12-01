import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePostDto, UpdatePostDto } from 'src/post/application/dtos/post.dto';
import { IPostRepository } from 'src/post/application/interfaces/post.repository.interface';
import { PostEntity } from 'src/post/domain/entities/post.entity';
import { PostMapper } from 'src/post/domain/mappers/post.mapper';

@Injectable()
export class PostRepository implements IPostRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: PostMapper,
  ) {}

  // create
  async create(data: CreatePostDto): Promise<PostEntity> {
    const toPersist = this.mapper.toPersistence(data);
    const created = await this.prisma.post.create({ data: toPersist });
    return this.mapper.toDomain(created);
  }

  // find by id
  async findById(id: string): Promise<PostEntity> {
    const record = await this.prisma.post.findUnique({
      where: { id },
    });

    if (!record) {
      throw new NotFoundException(`PostEntity with id ${id} not found`);
    }

    return this.mapper.toDomain(record);
  }

  // update
  async update(id: string, data: UpdatePostDto): Promise<PostEntity> {
    const toUpdate = this.mapper.toUpdatePersistence(data);
    const updated = await this.prisma.post.update({
      where: { id },
      data: toUpdate,
    });

    return this.mapper.toDomain(updated);
  }

  // find all
  async findAll(): Promise<PostEntity[]> {
    const records = await this.prisma.post.findMany();
    return records.map(record => this.mapper.toDomain(record));
  }

  // delete
  async delete(id: string): Promise<void> {
    await this.prisma.post.delete({
      where: { id },
    });
  }
}
