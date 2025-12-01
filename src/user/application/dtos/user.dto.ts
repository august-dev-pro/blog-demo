
import { IsOptional, IsString, IsEnum, IsInt, IsBoolean, IsDate, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from 'src/user/domain/enums/role.enum';



export class CreateUserDto {
@ApiProperty({ example: "alice.johnson@example.com"})
  @IsString()
  email: string;

@ApiProperty({ example: "SecurePass@2024"})
  @IsString()
  password: string;

@ApiProperty({ example: "john_doe"})
  @IsString()
  username: string;

@ApiProperty({ example: true})
  @IsBoolean()
  isActive: boolean;

   // Ajustez le rôle si nécessaire.
   @ApiPropertyOptional({ example: 'admin', type: 'string' })
  @IsEnum(Role)
  role?: Role.ADMIN;
    
}

export class UpdateUserDto {
@ApiPropertyOptional({ example: "alice.johnson@example.com" })
  @IsString()
  email?: string;

@ApiPropertyOptional({ example: "SecurePass@2024" })
  @IsString()
  password?: string;

@ApiPropertyOptional({ example: "john_doe" })
  @IsString()
  username?: string;

@ApiPropertyOptional({ example: true })
  @IsBoolean()
  isActive?: boolean;

   @ApiPropertyOptional({ example: 'admin', type: 'string' })
  @IsEnum(Role)
  role?: Role.ADMIN;
    
}
