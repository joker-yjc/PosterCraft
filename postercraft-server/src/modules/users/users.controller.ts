import { Controller, Get, Put, Body, UseGuards, Param } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { User } from '../../shared/decorators/user.decorator';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: any) {
    return this.usersService.getUserById(user.id);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  updateProfile(@User() user: any, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(user.id, dto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)  // 可能需要根据实际需求调整权限
  getUser(@Param('id') id: string) {
    return this.usersService.getUserById(id);
  }
}
