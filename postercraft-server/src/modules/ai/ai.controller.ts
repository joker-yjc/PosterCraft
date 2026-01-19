import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GenerateTemplateDto } from './dto/generate-template.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) { }

  @Post('generate-template')
  @UseGuards(JwtAuthGuard)
  async generateTemplate(@Body() dto: GenerateTemplateDto) {
    return this.aiService.generateTemplate(dto);
  }
}
