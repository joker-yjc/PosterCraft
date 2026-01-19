import { IsString, IsOptional, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CanvasSizeDto {
  @IsNumber()
  width: number;

  @IsNumber()
  height: number;
}

export class GenerateTemplateDto {
  @IsString()
  prompt: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => CanvasSizeDto)
  canvasSize?: CanvasSizeDto;
}