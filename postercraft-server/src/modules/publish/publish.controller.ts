import { Controller, Get, Param } from '@nestjs/common';
import { PublishService } from './publish.service';

@Controller('publish')
export class PublishController {
  constructor(private readonly publishService: PublishService) {}

  @Get(':code')
  getByCode(@Param('code') code: string) {
    return this.publishService.getPublishedByCode(code);
  }
}
