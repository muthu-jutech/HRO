import { Controller, Get, Post, Body } from '@nestjs/common';
import { CandidatesService } from './candidates.service';

@Controller('candidates')
export class CandidatesController {
  constructor(private candidatesService: CandidatesService) {}

  @Get()
  async findAll() {
    return this.candidatesService.findAll();
  }

  @Post()
  async create(@Body() body: any) {
    return this.candidatesService.create(body);
  }
}
