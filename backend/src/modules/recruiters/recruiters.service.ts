import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { Recruiter } from '../../core/database/models';
import { RecruiterStatus } from '../../core/constants';

@Injectable()
export class RecruitersService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    if (!Recruiter.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async create(recruiterData: any) {
    return await Recruiter.create(recruiterData);
  }

  async findByUserId(userId: string) {
    return await Recruiter.findOne({ where: { userId } });
  }

  async findAll() {
    return await Recruiter.findAll({ include: ['user'] });
  }

  async updateStatus(id: string, status: RecruiterStatus, declineMessage?: string) {
    try {
      console.log('Attempting to update recruiter status in database:', { id, status, declineMessage });
      
      const updateData: any = { status };
      if (declineMessage !== undefined) {
        updateData.declineMessage = declineMessage;
      }
      
      const result = await Recruiter.update(
        updateData,
        { where: { id } }
      );
      
      console.log('Update result:', result);
      return result;
    } catch (error) {
      console.error('Error in updateStatus:', error);
      throw error;
    }
  }

  async updateCreditBalance(id: string, amount: number) {
    return await Recruiter.update(
      { creditBalance: amount },
      { where: { id } }
    );
  }
}
