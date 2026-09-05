import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { Candidate } from '../../core/database/models';

@Injectable()
export class CandidatesService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    if (!Candidate.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async create(candidateData: any) {
    return await Candidate.create(candidateData);
  }

  async findByUserId(userId: string) {
    return await Candidate.findOne({ where: { userId } });
  }

  async findAll() {
    return await Candidate.findAll({ include: ['user'] });
  }
}
