import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';
import { WebhookService } from './webhook.service';
import { CreateWebhookDto, UpdateWebhookDto } from './dto/webhook.dto';

@Controller('webhooks')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) { }

  @Post('artworks/:artworkId')
  @UseGuards(JwtAuthGuard)
  async create(
    @User() user: any,
    @Param('artworkId') artworkId: string,
    @Body() dto: CreateWebhookDto,
  ) {
    // 确保dto中的artworkId与路径参数一致
    if (dto.artworkId !== artworkId) {
      throw new BadRequestException('Artwork ID mismatch');
    }
    return this.webhookService.create(user.id, dto);
  }

  @Get('artworks/:artworkId')
  @UseGuards(JwtAuthGuard)
  async findByArtwork(
    @User() user: any,
    @Param('artworkId') artworkId: string,
  ) {
    return this.webhookService.findByArtwork(artworkId, user.id);
  }

  @Put('artworks/:artworkId')
  @UseGuards(JwtAuthGuard)
  async update(
    @User() user: any,
    @Param('artworkId') artworkId: string,
    @Body() dto: UpdateWebhookDto,
  ) {
    // 获取该作品的webhook记录
    const webhook = await this.webhookService.findByArtwork(artworkId, user.id);
    if (!webhook) {
      throw new BadRequestException('Webhook not found');
    }
    return this.webhookService.update(webhook.id, user.id, dto);
  }

  @Delete('artworks/:artworkId')
  @UseGuards(JwtAuthGuard)
  async remove(
    @User() user: any,
    @Param('artworkId') artworkId: string,
  ) {
    // 获取该作品的webhook记录
    const webhook = await this.webhookService.findByArtwork(artworkId, user.id);
    if (!webhook) {
      throw new BadRequestException('Webhook not found');
    }
    return this.webhookService.remove(webhook.id, user.id);
  }
}
