import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBuildingDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  name: string;

  @IsOptional()
  @IsString({ message: 'Zip code must be a string' })
  zipCode?: string;

  @IsOptional()
  @IsString({ message: 'State must be a string' })
  state?: string;

  @IsOptional()
  @IsString({ message: 'City must be a string' })
  city?: string;

  @IsOptional()
  @IsString({ message: 'Neighborhood must be a string' })
  neighborhood?: string;

  @IsOptional()
  @IsString({ message: 'Street must be a string' })
  street?: string;

  @IsOptional()
  @IsString({ message: 'Number must be a string' })
  number?: string;

  @IsOptional()
  @IsString({ message: 'Complement must be a string' })
  complement?: string;

  @IsOptional()
  @IsString({ message: 'Building manager must be a string' })
  buildingManager?: string;

  @IsOptional()
  @IsString({ message: 'Building manager phone must be a string' })
  buildingManagerPhone?: string;
}
