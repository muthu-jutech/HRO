import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApplicationsService } from './applications.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private applicationsService: ApplicationsService) {}

  @Get('job/:jobId')
  async findByJobId(@Param('jobId') jobId: string) {
    return this.applicationsService.findByJobId(jobId);
  }

  @Get('candidate/:candidateId')
  async findByCandidateId(@Param('candidateId') candidateId: string) {
    return this.applicationsService.findByCandidateId(candidateId);
  }

  @Post()
  async create(@Body() body: any) {
    return this.applicationsService.create(body);
  }
}
