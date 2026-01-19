import { Injectable } from '@nestjs/common';
import { AiProvider } from './ai-provider.interface';

@Injectable()
export class QwenProvider implements AiProvider {
  async generateTemplate(prompt: string, options?: any): Promise<any> {
    // 这是一个模拟实现，实际应该调用通义千问API
    console.log(`Generating template with Qwen for prompt: ${prompt}`);

    // 模拟AI生成的JSON结构
    const mockResult = {
      version: '1.0',
      canvas: {
        width: options?.canvasSize?.width || 375,
        height: options?.canvasSize?.height || 667,
        background: '#ffffff',
      },
      elements: [
        {
          id: 'text_1',
          type: 'text',
          name: '标题',
          position: { x: 50, y: 100 },
          size: { width: 275, height: 60 },
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          zIndex: 1,
          content: prompt.substring(0, 20) + '...',
          font: {
            family: 'PingFang SC',
            size: 24,
            color: '#333333',
            bold: true,
            italic: false,
            underline: false,
            align: 'center' as const,
            lineHeight: 1.5,
            letterSpacing: 0,
          },
        },
      ],
    };

    return mockResult;
  }
}
