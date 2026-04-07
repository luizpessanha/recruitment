import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateJobApplicationDto {
  @IsInt()
  @IsNotEmpty({ message: 'candidateId não pode ser vazio' })
  candidateId!: number;
  @IsInt()
  @IsNotEmpty({ message: 'jobId não pode ser vazio' })
  jobId!: number;
}
