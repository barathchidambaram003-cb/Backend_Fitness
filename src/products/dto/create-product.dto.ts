import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsIn(['equipment', 'supplements'])
  category: 'equipment' | 'supplements';

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  imageUrl: string;

  @IsNumber()
  @Min(0)
  stock: number;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  brand?: string;
}