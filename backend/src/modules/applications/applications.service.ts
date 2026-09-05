import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { Application } from '../../core/database/models';

@Injectable()
export class ApplicationsService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    if (!Application.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async create(applicationData: any) {
    return await Application.create(applicationData);
  }

  async findByJobId(jobId: string) {
    return await Application.findAll({ where: { jobId }, include: ['candidate', 'job'] });
  }

  async findByCandidateId(candidateId: string) {
    return await Application.findAll({ where: { candidateId }, include: ['job'] });
  }
}
