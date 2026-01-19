import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';
import { ArtworksService } from './artworks.service';
import {
  CreateArtworkDto,
  UpdateArtworkDto,
  ArtworkQueryDto,
} from './dto/artwork.dto';

@Controller('artworks')
@UseGuards(JwtAuthGuard)
export class ArtworksController {
  constructor(private readonly artworksService: ArtworksService) { }

  @Get('my')
  findMyArtworks(@User() user: any, @Query() query: ArtworkQueryDto) {
    console.log(query);
    return this.artworksService.findMyArtworks(user.id, query);
  }

  @Get(':id')
  findOne(@User() user: any, @Param('id') id: string) {
    return this.artworksService.findOne(id, user.id);
  }

  @Post()
  create(@User() user: any, @Body() dto: CreateArtworkDto) {
    return this.artworksService.create(user.id, dto);
  }

  @Post(':id/publish')
  publish(@User() user: any, @Param('id') id: string) {
    return this.artworksService.publish(id, user.id);
  }

  @Delete(':id/publish')
  unpublish(@User() user: any, @Param('id') id: string) {
    return this.artworksService.unpublish(id, user.id);
  }

  @Post(':id/duplicate')
  duplicate(@User() user: any, @Param('id') id: string) {
    return this.artworksService.duplicate(id, user.id);
  }

  @Post(':id')
  update(
    @User() user: any,
    @Param('id') id: string,
    @Body() dto: UpdateArtworkDto,
  ) {
    return this.artworksService.update(id, user.id, dto);
  }

  @Delete(':id')
  remove(@User() user: any, @Param('id') id: string) {
    return this.artworksService.remove(id, user.id);
  }
}
