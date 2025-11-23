import {
  Body,
  Controller,
  HttpStatus,
  Post,
  Res
} from '@nestjs/common';
import { GptService } from './gpt.service';
import { OrthographyDto, OrthographyResponseDto } from './dtos';
import { ProsConsDiscusserDto } from './dtos';
import OpenAI, { APIPromise } from 'openai';
import type { Response } from 'express';

@Controller('gpt')
export class GptController {
  constructor(private readonly gptService: GptService) {}

  @Post('orthography-check')
  checkOrthography(@Body() orthographyDto: OrthographyDto): Promise<OpenAI.Chat.Completions.ChatCompletion & {_request_id?: string | null}> {
    // return body;
    return this.gptService.orthographyCheck(orthographyDto);
  }

  @Post('discussion')
  prosConsDicusser(
    @Body() prosConsDiscusserDto: ProsConsDiscusserDto,
  ) {
    return this.gptService.prosConsDicusser(prosConsDiscusserDto);
  }
  @Post('discussion-stream')
  async prosConsDicusserStream(
    @Body() prosConsDiscusserDto: ProsConsDiscusserDto,
    @Res() res: Response
  ) {
    const stream = await this.gptService.prosConsDicusserStream(prosConsDiscusserDto);
    res.status(HttpStatus.OK);
    res.setHeader('Content-Type', 'text/event-stream');
    for await (const chunk of stream) {
      const piece = chunk.choices[0]?.delta?.content || '';
      res.write(piece);
    }
    res.end();
  }
}
