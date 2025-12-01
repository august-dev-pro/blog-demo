import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AuthService } from 'src/auth/services/auth.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthController } from 'src/auth/controllers/auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtStrategy } from 'src/auth/strategy/jwt.strategy';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Module({
  imports: [
    UserModule,
    
    PassportModule,
    JwtModule.register({ secret: 'your-secret-key', signOptions: { expiresIn: '1h' } }),
  ],
  controllers: [AuthController],
  providers: [
    PrismaService,
    AuthService,
    JwtStrategy,
    AuthGuard,
    JwtService
  ],
  exports: [AuthService],
})
export class AuthModule {}