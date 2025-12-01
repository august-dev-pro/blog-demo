
import { Injectable } from '@nestjs/common';
import { UserEntity } from 'src/user/domain/entities/user.entity';
import { CreateUserDto, UpdateUserDto } from 'src/user/application/dtos/user.dto';

 


@Injectable()
export class UserMapper {
  toDomain(data: any): UserEntity {
    return new UserEntity(
      data.id,
      data.createdAt,
      data.updatedAt,
      data.email,
      data.password,
      data.username,
      data.isActive
    );
  }

  toPersistence(dto: CreateUserDto): any {
    return {
      email: dto.email,
      password: dto.password,
      username: dto.username,
      isActive: dto.isActive,
    };
  }

  toUpdatePersistence(dto: UpdateUserDto): any {
    const data: any = {};
    if (dto.email !== undefined) data.email = dto.email;
    if (dto.password !== undefined) data.password = dto.password;
    if (dto.username !== undefined) data.username = dto.username;
    if (dto.isActive !== undefined) data.isActive = dto.isActive;
    return data;
  }
}
