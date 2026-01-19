import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../shared/prisma.service';
import {
  CreateTemplateDto,
  UpdateTemplateDto,
  TemplateQueryDto,
} from './dto/template.dto';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) { }

  /**
   * 创建模板
   */
  async create(userId: string, dto: CreateTemplateDto) {
    try {
      return await this.prisma.template.create({
        data: {
          userId,
          title: dto.title,
          description: dto.description,
          category: dto.category,
          tags: dto.tags || [],
          canvasData: dto.canvasData, // 确保类型兼容
          thumbnail: dto.thumbnail,
          isPublic: dto.isPublic ?? false,
        },
      });
    } catch (error) {
      console.error('Create Template Error:', error);
      throw error;
    }
  }

  /**
   * 查找模板列表 (支持分页、搜索、分类)
   */
  async findAll(query: TemplateQueryDto, isPublicOnly = true, userId?: string) {
    const { keyword, category, page = 1, pageSize = 10 } = query;
    const skip = (page - 1) * pageSize;

    const where: any = {};

    if (isPublicOnly) {
      where.isPublic = true;
    } else if (userId) {
      where.userId = userId;
    }

    if (keyword) {
      where.OR = [
        { title: { contains: keyword, mode: 'insensitive' } },
        { description: { contains: keyword, mode: 'insensitive' } },
      ];
    }

    if (category) {
      where.category = category;
    }

    const [list, total] = await Promise.all([
      this.prisma.template.findMany({
        where,
        skip,
        take: Number(pageSize),
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              nickname: true,
              avatar: true,
            },
          },
        },
      }),
      this.prisma.template.count({ where }),
    ]);

    return {
      list,
      total,
      page: Number(page),
      pageSize: Number(pageSize),
    };
  }

  /**
   * 查找单个模板
   */
  async findOne(id: string, userId?: string) {
    const template = await this.prisma.template.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            nickname: true,
            avatar: true,
          },
        },
      },
    });

    if (!template) {
      throw new NotFoundException('模板不存在');
    }

    // 如果不是公开模板，且访问者不是创建者，则禁止访问
    if (!template.isPublic && template.userId !== userId) {
      throw new ForbiddenException('无权访问该模板');
    }

    return template;
  }

  /**
   * 更新模板
   */
  async update(id: string, userId: string, dto: UpdateTemplateDto) {
    const template = await this.prisma.template.findUnique({ where: { id } });

    if (!template) {
      throw new NotFoundException('模板不存在');
    }

    if (template.userId !== userId) {
      throw new ForbiddenException('无权修改该模板');
    }

    return this.prisma.template.update({
      where: { id },
      data: dto,
    });
  }

  /**
   * 删除模板
   */
  async remove(id: string, userId: string) {
    const template = await this.prisma.template.findUnique({ where: { id } });

    if (!template) {
      throw new NotFoundException('模板不存在');
    }

    if (template.userId !== userId) {
      throw new ForbiddenException('无权删除该模板');
    }

    return this.prisma.template.delete({ where: { id } });
  }

  /**
   * 使用模板 (增加使用次数，并基于模板创建新作品)
   */
  async use(id: string, userId: string) {
    // 检查模板是否存在
    const template = await this.prisma.template.findUnique({ where: { id } });
    if (!template) {
      throw new NotFoundException('模板不存在');
    }

    // 基于模板创建新作品
    const artwork = await this.prisma.artwork.create({
      data: {
        userId,
        templateId: id, // 记录来源模板
        title: `${template.title} - 副本`,
        canvasData: template.canvasData as any, // 类型断言
        thumbnail: template.thumbnail,
      },
    });

    // 增加模板使用次数
    await this.prisma.template.update({
      where: { id },
      data: {
        useCount: { increment: 1 },
      },
    });

    // 返回新作品 ID
    return { artworkId: artwork.id };
  }

  /**
   * 复制模板
   */
  async duplicate(id: string, userId: string) {
    // 检查模板是否存在及权限
    const template = await this.prisma.template.findUnique({ where: { id } });
    if (!template) {
      throw new NotFoundException('模板不存在');
    }

    // 只能复制自己的模板或公开模板
    if (template.userId !== userId && !template.isPublic) {
      throw new ForbiddenException('无权复制该模板');
    }

    // 创建新模板（副本）
    const newTemplate = await this.prisma.template.create({
      data: {
        userId, // 新模板归属于当前用户
        title: `${template.title} - 副本`,
        description: template.description,
        category: template.category,
        tags: template.tags,
        canvasData: template.canvasData as any,
        thumbnail: template.thumbnail,
        isPublic: false, // 复制的模板默认为私有
      },
    });

    return newTemplate;
  }
}
