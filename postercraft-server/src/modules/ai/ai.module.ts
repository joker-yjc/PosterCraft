import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { QwenProvider } from './providers/qwen.provider';

@Module({
  controllers: [AiController],
  providers: [AiService, QwenProvider],
  exports: [AiService],
})
export class AiModule { }
