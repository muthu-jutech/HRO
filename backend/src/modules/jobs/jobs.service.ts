import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { Job } from '../../core/database/models';

@Injectable()
export class JobsService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    if (!Job.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async create(jobData: any) {
    return await Job.create(jobData);
  }

  async findAll() {
    return await Job.findAll({ where: { isActive: true }, include: ['recruiter'] });
  }

  async findByRecruiterId(recruiterId: string) {
    return await Job.findAll({ where: { recruiterId } });
  }

  async findById(id: string) {
    return await Job.findByPk(id, { include: ['recruiter'] });
  }
}
