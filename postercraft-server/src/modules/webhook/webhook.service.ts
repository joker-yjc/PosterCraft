import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/prisma.service';
import { CreateWebhookDto, UpdateWebhookDto } from './dto/webhook.dto';

@Injectable()
export class WebhookService {
  constructor(private prisma: PrismaService) { }

  async create(userId: string, dto: CreateWebhookDto) {
    const { artworkId, url, secret, isActive = true } = dto;

    // 验证用户是否拥有该作品
    const artwork = await this.prisma.artwork.findFirst({
      where: {
        id: artworkId,
        userId: userId,
      },
    });

    if (!artwork) {
      throw new Error('Artwork not found or access denied');
    }

    return this.prisma.webhook.create({
      data: {
        userId,
        artworkId,
        url,
        secret,
        isActive,
      },
    });
  }

  async findOne(id: string, userId: string) {
    return this.prisma.webhook.findFirst({
      where: {
        id,
        userId,
      },
    });
  }

  async findByArtwork(artworkId: string, userId: string) {
    return this.prisma.webhook.findFirst({
      where: {
        artworkId,
        userId,
      },
    });
  }

  async update(id: string, userId: string, dto: UpdateWebhookDto) {
    return this.prisma.webhook.updateMany({
      where: {
        id,
        userId,
      },
      data: dto,
    });
  }

  async remove(id: string, userId: string) {
    return this.prisma.webhook.deleteMany({
      where: {
        id,
        userId,
      },
    });
  }

  // async triggerWebhook(artworkId: string, formData: any) {
  //   // 获取该作品的所有活动webhooks
  //   const webhooks = await this.prisma.webhook.findMany({
  //     where: {
  //       artworkId,
  //       isActive: true,
  //     },
  //   });

  //   // 并发触发所有webhooks
  //   const promises = webhooks.map(webhook => {
  //     return this.sendWebhookRequest(webhook.url, formData, webhook.secret);
  //   });

  //   await Promise.all(promises);
  // }

  private async sendWebhookRequest(url: string, data: any, secret?: string) {
    // 这里可以使用axios或其他HTTP客户端来发送webhook请求
    console.log(`Triggering webhook to ${url} with data:`, data);
    // 实际实现中需要发送HTTP请求
  }
}
