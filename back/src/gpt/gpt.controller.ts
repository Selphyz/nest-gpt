import { Body, Controller, Post } from '@nestjs/common';
import { GptService } from './gpt.service';
import { OrthographyDto, OrthographyResponseDto } from './dtos';
import { ArgumentDto } from './dtos/ArgumentDto';

@Controller('gpt')
export class GptController {
  constructor(private readonly gptService: GptService) {}

  @Post('orthography-check')
  checkOrthography(@Body() orthographyDto: OrthographyDto): Promise<OrthographyResponseDto> {
    // return body;
    return this.gptService.checkOrthography(orthographyDto);
  }

  @Post('discussion')
  getDiscussionGpt(@Body() argument: ArgumentDto) {
    return this.gptService.getDiscussion(argument);
  }
}
