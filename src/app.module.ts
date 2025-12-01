import { Module } from '@nestjs/common';
// 🛡️ Décommentez les lignes ci-dessous si vous souhaitez activer les guards globalement
// import { APP_GUARD } from '@nestjs/core';
// import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
// import { RolesGuard } from 'src/auth/guards/role.guard';
import { AuthModule } from 'src/auth/auth.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { CommentModule } from 'src/comment/comment.module';
import { PostModule } from 'src/post/post.module';
import { UserModule } from 'src/user/user.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true, // Rendre ConfigModule accessible globalement
      envFilePath: '.env', // Charger les variables d'environnement
    }), UserModule,
  AuthModule, PostModule, CommentModule,],
  controllers: [AppController],
  providers: [
    // 🛡️ Décommentez ces lignes pour appliquer les guards à toutes les routes automatiquement
    /*
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard, // 🛡️ AuthGuard global
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard, // 🛡️ RoleGuard global
    },
    */

    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,   // 🔁 Global interceptor pour structurer les réponses
    },AppService],
})
export class AppModule {}
