import { IsInt, IsOptional, IsString } from 'class-validator';

class Prompt {
  @IsString()
  prompt: string;
}
export class OrthographyDto {

  @IsString()
  readonly prompt: string;

  @IsInt()
  @IsOptional()
  readonly maxTokens?: number;

  @IsInt()
  @IsOptional()
  readonly options?: number;
}

export class OrthographyResponseDto {
  userScore: number;
  errors: string[];
  message: string;
}
