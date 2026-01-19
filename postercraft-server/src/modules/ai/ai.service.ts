import { Injectable } from '@nestjs/common';
import { QwenProvider } from './providers/qwen.provider';
import { GenerateTemplateDto } from './dto/generate-template.dto';

@Injectable()
export class AiService {
  constructor(private readonly qwenProvider: QwenProvider) { }

  async generateTemplate(dto: GenerateTemplateDto) {
    const { prompt, category, canvasSize } = dto;

    // 使用Qwen提供者生成模板
    const result = await this.qwenProvider.generateTemplate(prompt, {
      category,
      canvasSize,
    });

    return result;
  }
}
