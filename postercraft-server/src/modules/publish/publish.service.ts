import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../shared/prisma.service';

@Injectable()
export class PublishService {
  constructor(private prisma: PrismaService) {}

  async getPublishedByCode(code: string) {
    const artwork = await this.prisma.artwork.findFirst({
      where: {
        publishUrl: code,
        isPublished: true,
      },
    });

    if (!artwork) {
      throw new NotFoundException('页面不存在或已被下线');
    }

    return {
      id: code,
      title: artwork.title,
      description: null,
      category: null,
      tags: [],
      isPublic: true,
      allowCopy: false,
      publishUrl: `/p/${code}`,
      qrCodeUrl: `/p/${code}`,
      viewCount: 0,
      copyCount: 0,
      publishTime: artwork.createdAt,
      updateTime: artwork.updatedAt,
      status: 'published',
      canvasData: artwork.canvasData as any,
    };
  }
}
