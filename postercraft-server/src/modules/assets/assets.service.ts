import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/prisma.service';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) { }

  async create(
    userId: string,
    fileUrl: string,
    fileName: string,
    fileSize: bigint,
    fileType: string,
    folder: string | null = null,
  ) {
    const asset = await this.prisma.asset.create({
      data: {
        userId,
        fileUrl,
        fileName,
        fileSize,
        fileType,
        folder,
      },
    });

    // 将 BigInt 转换为 Number
    return {
      ...asset,
      fileSize: Number(asset.fileSize),
    };
  }

  /**
   * 获取用户的素材列表
   */
  async findAll(userId: string, skip: number, take: number) {
    const [list, total] = await Promise.all([
      this.prisma.asset.findMany({
        where: { userId },
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          userId: true,
          fileName: true,
          fileUrl: true,
          fileSize: true,
          folder: true,
          createdAt: true,
        },
      }),
      this.prisma.asset.count({ where: { userId } }),
    ]);

    // 将 BigInt 转换为 Number 以避免序列化问题
    const listWithNumbers = list.map(item => ({
      ...item,
      fileSize: Number(item.fileSize),
    }));

    return { list: listWithNumbers, total };
  }

  /**
   * 删除素材
   */
  async remove(id: string, userId: string) {
    // 确保只能删除自己的素材
    return this.prisma.asset.deleteMany({
      where: {
        id,
        userId,
      },
    });
  }
}
