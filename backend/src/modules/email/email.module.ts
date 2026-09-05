import { Module } from '@nestjs/common';
import { EmailController } from './email.controller';
import { EmailService } from '../../core/utils/email.service';

@Module({
  controllers: [EmailController],
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}