import { Type } from 'class-transformer';
import {
  IsDate,
  IsDecimal,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxDate,
  MinLength,
} from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'Title is required.' })
  @IsString({ message: 'Title must be a string.' })
  @MinLength(3, { message: 'Title must be at least 3 characters long.' })
  title: string;

  @IsNotEmpty({ message: 'Date is required.' })
  @Type(() => Date)
  @IsDate({ message: 'Date must be a valid date.' })
  @MaxDate(new Date(), { message: 'Date cannot be in the future.' })
  date: Date;

  @IsNotEmpty({ message: 'Building ID is required.' })
  @IsString({ message: 'Building ID must be a string.' })
  buildingId: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string.' })
  description?: string;

  @IsOptional()
  @IsDecimal(
    { decimal_digits: '0,2' },
    { message: 'Price must be a decimal with up to 2 decimal places.' },
  )
  @Matches(/^\d+(\.\d{1,2})?$/, {
    message: 'Price must be zero or greater.',
  })
  price?: string;
}
