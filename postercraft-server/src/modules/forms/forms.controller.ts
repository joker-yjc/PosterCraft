import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FormsService } from './forms.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';

@Controller('forms')
export class FormsController {
  constructor(private readonly formsService: FormsService) {}

  @Post('submit/:code')
  submit(
    @Param('code') code: string,
    @Body() formData: Record<string, unknown>,
    @Req() req: any,
  ) {
    const ip =
      (req.headers['x-forwarded-for'] as string | undefined)
        ?.split(',')[0]
        ?.trim() ||
      req.ip ||
      null;
    const userAgent = (req.headers['user-agent'] as string | undefined) || null;

    return this.formsService.submitByPublishCode(code, formData, ip, userAgent);
  }

  @Get('artworks/:id/submissions')
  @UseGuards(JwtAuthGuard)
  findSubmissions(
    @User() user: any,
    @Param('id') artworkId: string,
    @Query('page') page = 1,
    @Query('pageSize') pageSize = 10,
  ) {
    return this.formsService.findSubmissions(
      user.id,
      artworkId,
      Number(page),
      Number(pageSize),
    );
  }

  @Delete('submissions/:id')
  @UseGuards(JwtAuthGuard)
  deleteSubmission(@User() user: any, @Param('id') id: string) {
    return this.formsService.deleteSubmission(user.id, id);
  }

  @Post('submissions/batch-delete')
  @UseGuards(JwtAuthGuard)
  batchDelete(@User() user: any, @Body('ids') ids: string[]) {
    return this.formsService.batchDeleteSubmissions(user.id, ids);
  }
}
