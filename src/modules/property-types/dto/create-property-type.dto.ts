import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreatePropertyTypeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  type_name!: string;
}