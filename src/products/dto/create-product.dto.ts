import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsUrl,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Nike Air Force 1' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'Classic white sneakers' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 129.99 })
  @IsNumber()
  @IsPositive()
  cost!: number;

  @ApiProperty({
    example: ['https://example.com/pic1.jpg'],
    type: [String],
  })
  @IsArray()
  @IsUrl({}, { each: true })
  picture!: string[];
}