import { CreateUserDto, UpdateUserDto } from 'src/user/application/dtos/user.dto';
import { UserEntity } from 'src/user/domain/entities/user.entity';

export interface IUserRepository {
  create(data: CreateUserDto): Promise<UserEntity>;
  findById(id: string): Promise<UserEntity | null>;
  findAll(): Promise<UserEntity[]>;
  update(id: string, data: UpdateUserDto): Promise<UserEntity | null>;
  delete(id: string): Promise<void>;
}