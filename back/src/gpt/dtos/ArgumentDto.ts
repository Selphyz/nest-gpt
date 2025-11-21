import { IsString } from 'class-validator';

export class ArgumentDto {
  @IsString()
  prompt: string;
}
