import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { RecruitersModule } from '../modules/recruiters/recruiters.module';
import { CreditsModule } from '../modules/credits/credits.module';

@Module({
  imports: [RecruitersModule, CreditsModule],
  controllers: [AdminController],
})
export class AdminModule {}
