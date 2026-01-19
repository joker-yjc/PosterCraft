import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PrismaService } from '../../shared/prisma.service';
import {
  CreateArtworkDto,
  UpdateArtworkDto,
  ArtworkQueryDto,
} from './dto/artwork.dto';

@Injectable()
export class ArtworksService {
  constructor(private prisma: PrismaService) { }

  async create(userId: string, dto: CreateArtworkDto) {
    return this.prisma.artwork.create({
      data: {
        userId,
        templateId: dto.templateId, // 添加模板 ID
        title: dto.title,
        canvasData: dto.canvasData,
        thumbnail: dto.thumbnail,
      },
    });
  }

  async findMyArtworks(userId: string, query: ArtworkQueryDto) {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 12;
    const skip = (page - 1) * pageSize;

    const [list, total] = await Promise.all([
      this.prisma.artwork.findMany({
        where: { userId },
        skip,
        take: pageSize,
        orderBy: { updatedAt: 'desc' },
        include: {
          template: {
            select: {
              id: true,
              title: true,
              category: true,
            },
          },
        },
      }),
      this.prisma.artwork.count({ where: { userId } }),
    ]);

    return {
      list,
      total,
      page,
      pageSize,
    };
  }

  async findOne(id: string, userId: string) {
    const artwork = await this.prisma.artwork.findUnique({
      where: { id },
      include: {
        template: {
          select: {
            id: true,
            title: true,
            category: true,
          },
        },
      },
    });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权访问该作品');
    }

    return artwork;
  }

  async update(id: string, userId: string, dto: UpdateArtworkDto) {
    const artwork = await this.prisma.artwork.findUnique({ where: { id } });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权修改该作品');
    }

    // 检查作品是否已发布，已发布的作品不允许修改
    if (artwork.isPublished) {
      throw new ForbiddenException('已发布的作品不允许修改，请先下线或复制后编辑');
    }

    return this.prisma.artwork.update({
      where: { id },
      data: {
        title: dto.title ?? artwork.title,
        canvasData: dto.canvasData ?? artwork.canvasData,
        thumbnail: dto.thumbnail ?? artwork.thumbnail,
      },
    });
  }

  async remove(id: string, userId: string) {
    const artwork = await this.prisma.artwork.findUnique({ where: { id } });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权删除该作品');
    }

    // 检查作品是否已发布，已发布的作品需要先下线才能删除
    if (artwork.isPublished) {
      throw new ForbiddenException('已发布的作品不允许删除，请先下线');
    }

    await this.prisma.artwork.delete({
      where: { id },
    });

    return null;
  }

  async publish(id: string, userId: string) {
    const artwork = await this.prisma.artwork.findUnique({ where: { id } });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权发布该作品');
    }

    const existingCode = artwork.publishUrl;
    const shortCode =
      existingCode && existingCode.trim().length > 0
        ? existingCode
        : randomUUID().replace(/-/g, '').slice(0, 10);

    const updated = await this.prisma.artwork.update({
      where: { id },
      data: {
        isPublished: true,
        publishUrl: shortCode,
      },
    });

    return {
      publishUrl: updated.publishUrl,
      shortCode,
    };
  }

  async unpublish(id: string, userId: string) {
    const artwork = await this.prisma.artwork.findUnique({ where: { id } });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权取消发布该作品');
    }

    await this.prisma.artwork.update({
      where: { id },
      data: {
        isPublished: false,
      },
    });

    return null;
  }

  // 复制作品
  async duplicate(id: string, userId: string) {
    const artwork = await this.prisma.artwork.findUnique({
      where: { id },
      include: {
        template: true,
      },
    });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权复制该作品');
    }

    // 创建新作品，保持同一模板来源
    return this.prisma.artwork.create({
      data: {
        userId,
        templateId: artwork.templateId, // 保持模板来源
        title: `${artwork.title} - 副本`,
        canvasData: artwork.canvasData as any, // 类型断言
        thumbnail: artwork.thumbnail,
      },
    });
  }
}
