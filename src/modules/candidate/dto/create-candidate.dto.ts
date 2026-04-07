import { IsString, IsEmail, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateCandidateDto {
  @IsString()
  name!: string;
  @IsEmail()
  email!: string;

  @IsString()
  phone?: string;
  @IsOptional()
  @IsString()
  resumeUrl?: string;
}
