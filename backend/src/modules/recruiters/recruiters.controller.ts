import { Controller, Get, Put, Body, Param } from '@nestjs/common';
import { RecruitersService } from './recruiters.service';

@Controller('recruiters')
export class RecruitersController {
  constructor(private recruitersService: RecruitersService) {}

  @Get()
  async findAll() {
    return this.recruitersService.findAll();
  }

  @Put(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string; declineMessage?: string }
  ) {
    return this.recruitersService.updateStatus(id, body.status as any, body.declineMessage);
  }

  @Put(':id/credits')
  async updateCredits(@Param('id') id: string, @Body() body: { amount: number }) {
    return this.recruitersService.updateCreditBalance(id, body.amount);
  }
}
