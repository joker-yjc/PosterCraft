import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  UseGuards,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AssetsService } from './assets.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';

@Controller('assets')
@UseGuards(JwtAuthGuard)
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) { }

  /**
   * 获取我的素材列表
   */
  @Get('my')
  findAll(
    @User() user: any,
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 20,
  ) {
    const skip = (page - 1) * pageSize;
    return this.assetsService.findAll(user.id, Number(skip), Number(pageSize));
  }

  /**
   * 上传素材 (Mock 实现)
   * 这里集成了文件上传和数据库记录创建
   */
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@User() user: any, @UploadedFile() file: Express.Multer.File) {
    // Mock 素材图片库：按类别提供真实图片
    const mockAssets = [
      // 设计素材
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      // 背景纹理
      'https://images.unsplash.com/photo-1557683316-973673baf926?w=800',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800',
      // 图标/Logo
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
      // 产品图
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      // 人物素材
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
      // 图案元素
      `https://api.dicebear.com/7.x/icons/svg?seed=${Date.now()}`,
    ];

    // 随机选择一个 mock URL
    const mockUrl = mockAssets[Math.floor(Math.random() * mockAssets.length)];
    const fileName = file?.originalname || `asset-${Date.now()}.png`;
    const fileSize = BigInt(file?.size ?? 0);
    const fileType = file?.mimetype ?? 'application/octet-stream';

    return this.assetsService.create(
      user.id,
      mockUrl,
      fileName,
      fileSize,
      fileType,
      null,
    );
  }

  /**
   * 删除素材
   */
  @Delete(':id')
  remove(@Param('id') id: string, @User() user: any) {
    return this.assetsService.remove(id, user.id);
  }
}
