import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { TemplatesService } from './templates.service';
import {
  CreateTemplateDto,
  UpdateTemplateDto,
  TemplateQueryDto,
} from './dto/template.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../../shared/guards/optional-jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';

@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) { }

  /**
   * 创建模板
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  create(@User() user: any, @Body() createTemplateDto: CreateTemplateDto) {
    return this.templatesService.create(user.id, createTemplateDto);
  }

  /**
   * 模板广场列表 (公开模板)
   */
  @Get()
  findAll(@Query() query: TemplateQueryDto) {
    return this.templatesService.findAll(query, true);
  }

  /**
   * 我的模板列表
   */
  @Get('my')
  @UseGuards(JwtAuthGuard)
  findMyTemplates(@User() user: any, @Query() query: TemplateQueryDto) {
    return this.templatesService.findAll(query, false, user.id);
  }

  /**
   * 获取模板详情
   * 如果有登录，传入 userId 以判断私有权限
   */
  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.templatesService.findOne(id, req.user?.id);
  }

  /**
   * 更新模板
   */
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @User() user: any,
    @Body() updateTemplateDto: UpdateTemplateDto,
  ) {
    return this.templatesService.update(id, user.id, updateTemplateDto);
  }

  /**
   * 删除模板
   */
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string, @User() user: any) {
    return this.templatesService.remove(id, user.id);
  }

  /**
   * 使用模板 (增加计数，并创建新作品)
   */
  @Post(':id/use')
  @UseGuards(JwtAuthGuard)
  use(@Param('id') id: string, @User() user: any) {
    return this.templatesService.use(id, user.id);
  }

  /**
   * 复制模板
   */
  @Post(':id/duplicate')
  @UseGuards(JwtAuthGuard)
  duplicate(@Param('id') id: string, @User() user: any) {
    return this.templatesService.duplicate(id, user.id);
  }
}
