import { Module } from '@nestjs/common';
import { GptController } from './gpt/gpt.controller';
import { GptService } from './gpt/gpt.service';
import { GptModule } from './gpt/gpt.module';
import { ConfigModule } from '@nestjs/config'

@Module({
  imports: [
    GptModule,
    ConfigModule.forRoot({isGlobal: true})
  ],
  controllers: [GptController],
  providers: [GptService],
})
export class AppModule {}
