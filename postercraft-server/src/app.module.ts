import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedModule } from './shared/shared.module';
import { AuthModule } from './modules/auth/auth.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { UploadModule } from './modules/upload/upload.module';
import { AssetsModule } from './modules/assets/assets.module';
import { ArtworksModule } from './modules/artworks/artworks.module';
import { PublishModule } from './modules/publish/publish.module';
import { FormsModule } from './modules/forms/forms.module';
import { AiModule } from './modules/ai/ai.module';
import { UsersModule } from './modules/users/users.module';
import { WebhookModule } from './modules/webhook/webhook.module';
import jwtConfig from './config/jwt.config';
import databaseConfig from './config/database.config';
import ossConfig from './config/oss.config';
import aiConfig from './config/ai.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [jwtConfig, databaseConfig, ossConfig, aiConfig],
    }),
    SharedModule,
    AuthModule,
    TemplatesModule,
    UploadModule,
    AssetsModule,
    ArtworksModule,
    PublishModule,
    FormsModule,
    AiModule,
    UsersModule,
    WebhookModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
