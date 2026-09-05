import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { RecruitersService } from '../modules/recruiters/recruiters.service';
import { CreditsService } from '../modules/credits/credits.service';

@Controller('admin')
export class AdminController {
  constructor(
    private recruitersService: RecruitersService,
    private creditsService: CreditsService,
  ) {}

  @Get('recruiters')
  async getAllRecruiters() {
    return this.recruitersService.findAll();
  }

  @Put('recruiters/:id/status')
  async updateRecruiterStatus(
    @Param('id') id: string,
    @Body() body: { status: string; declineMessage?: string }
  ) {
    try {
      console.log('Updating recruiter status:', id, body.status);
      const result = await this.recruitersService.updateStatus(id, body.status as any, body.declineMessage);
      console.log('Update result:', result);
      return result;
    } catch (error) {
      console.error('Error updating recruiter status:', error);
      throw error;
    }
  }

  @Post('recruiters/:id/credits/add')
  async addCredits(
    @Param('id') id: string,
    @Body() body: { amount: number; reason: string }
  ) {
    return this.creditsService.addCredits(id, body.amount, body.reason);
  }

  @Post('recruiters/:id/credits/deduct')
  async deductCredits(
    @Param('id') id: string,
    @Body() body: { amount: number; reason: string }
  ) {
    return this.creditsService.deductCredits(id, body.amount, body.reason);
  }

  @Get('recruiters/:id/credits/history')
  async getCreditHistory(@Param('id') id: string) {
    return this.creditsService.getTransactionHistory(id);
  }
}
