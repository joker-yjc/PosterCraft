import { IsInt, IsOptional, IsString, Min } from 'class-validator';
import type { CanvasData } from '../../../shared/types/canvas';
import { Type } from 'class-transformer';

export class CreateArtworkDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  templateId?: string; // 来源模板 ID

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  // 这里直接使用 any，前端会保证结构符合 CanvasData 类型
  canvasData: CanvasData | any;

  @IsOptional()
  @IsString()
  thumbnail?: string;
}

export class UpdateArtworkDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  canvasData?: CanvasData | any;

  @IsOptional()
  @IsString()
  thumbnail?: string;
}

export class ArtworkQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageSize?: number;
}
