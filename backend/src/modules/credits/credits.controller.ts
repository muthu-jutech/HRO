import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CreditsService } from './credits.service';

@Controller('credits')
export class CreditsController {
  constructor(private creditsService: CreditsService) {}

  @Post('add')
  async addCredits(@Body() body: { recruiterId: string; amount: number; reason: string }) {
    return this.creditsService.addCredits(body.recruiterId, body.amount, body.reason);
  }

  @Post('deduct')
  async deductCredits(@Body() body: { recruiterId: string; amount: number; reason: string }) {
    return this.creditsService.deductCredits(body.recruiterId, body.amount, body.reason);
  }

  @Get('history/:recruiterId')
  async getHistory(@Param('recruiterId') recruiterId: string) {
    return this.creditsService.getTransactionHistory(recruiterId);
  }
}
