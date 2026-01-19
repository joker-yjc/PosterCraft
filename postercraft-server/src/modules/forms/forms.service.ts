import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../shared/prisma.service';

@Injectable()
export class FormsService {
  constructor(private prisma: PrismaService) {}

  async submitByPublishCode(
    code: string,
    formData: Record<string, unknown>,
    ipAddress: string | null,
    userAgent: string | null,
  ) {
    const artwork = await this.prisma.artwork.findFirst({
      where: {
        publishUrl: code,
        isPublished: true,
      },
    });

    if (!artwork) {
      throw new NotFoundException('页面不存在或已被下线');
    }

    return this.prisma.formSubmission.create({
      data: {
        artworkId: artwork.id,
        formData: formData as any,
        ipAddress,
        userAgent,
      },
    });
  }

  async findSubmissions(
    userId: string,
    artworkId: string,
    page = 1,
    pageSize = 10,
  ) {
    const artwork = await this.prisma.artwork.findUnique({
      where: { id: artworkId },
    });

    if (!artwork) {
      throw new NotFoundException('作品不存在');
    }

    if (artwork.userId !== userId) {
      throw new ForbiddenException('无权查看该作品的表单数据');
    }

    const skip = (page - 1) * pageSize;

    const [list, total] = await Promise.all([
      this.prisma.formSubmission.findMany({
        where: { artworkId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pageSize,
      }),
      this.prisma.formSubmission.count({ where: { artworkId } }),
    ]);

    return {
      list,
      total,
      page,
      pageSize,
    };
  }

  async deleteSubmission(userId: string, id: string) {
    const submission = await this.prisma.formSubmission.findUnique({
      where: { id },
      include: {
        artwork: true,
      },
    });

    if (!submission) {
      throw new NotFoundException('记录不存在');
    }

    if (submission.artwork.userId !== userId) {
      throw new ForbiddenException('无权删除该记录');
    }

    await this.prisma.formSubmission.delete({
      where: { id },
    });

    return null;
  }

  async batchDeleteSubmissions(userId: string, ids: string[]) {
    const result = await this.prisma.formSubmission.deleteMany({
      where: {
        id: { in: ids },
        artwork: {
          userId,
        },
      },
    });

    return {
      deletedCount: result.count,
    };
  }
}
