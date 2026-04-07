import { IsString, IsNotEmpty } from 'class-validator';

export class CreateJobDto {
  @IsString()
  @IsNotEmpty({ message: 'The title field is required!' })
  title!: string;

  @IsString()
  description!: string;
}
