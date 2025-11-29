import { IsNotEmpty, IsString } from 'class-validator';

export class CreateLaboratoryDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
