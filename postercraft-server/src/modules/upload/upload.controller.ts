import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('upload')
export class UploadController {
  /**
   * 通用文件上传接口 (Mock 实现)
   * 实际生产环境应上传到 OSS 或保存到本地静态目录
   */
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    // Mock 图片库：提供多种分类的图片
    const mockImages = [
      // 产品图片
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800',
      // 食物图片
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
      // 自然风景
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      // 人物图片
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      // 城市建筑
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
      // 科技数码
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800',
      // 随机头像（备用）
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
    ];

    // 根据文件类型选择对应的 mock 图片
    let mockUrl: string;
    const fileType = file?.mimetype || 'image/png';

    if (fileType.startsWith('image/')) {
      // 随机选择一张图片
      mockUrl = mockImages[Math.floor(Math.random() * mockImages.length)];
    } else {
      // 非图片文件使用头像
      mockUrl = `https://api.dicebear.com/7.x/shapes/svg?seed=${Date.now()}`;
    }

    return {
      url: mockUrl,
      filename: file?.originalname || 'upload.png',
    };
  }
}
