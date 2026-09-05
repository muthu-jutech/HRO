import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { CreditTransaction, Recruiter } from '../../core/database/models';
import { TransactionType } from '../../core/constants';

@Injectable()
export class CreditsService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    if (!CreditTransaction.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async addCredits(recruiterId: string, amount: number, reason: string) {
    const recruiter = await Recruiter.findByPk(recruiterId);
    if (!recruiter) {
      throw new Error('Recruiter not found');
    }

    const newBalance = recruiter.creditBalance + amount;
    await recruiter.update({ creditBalance: newBalance });

    await CreditTransaction.create({
      recruiterId,
      amount,
      type: TransactionType.ADDED_BY_ADMIN,
      reason,
      balanceAfter: newBalance,
    });

    return { balance: newBalance };
  }

  async deductCredits(recruiterId: string, amount: number, reason: string) {
    const recruiter = await Recruiter.findByPk(recruiterId);
    if (!recruiter) {
      throw new Error('Recruiter not found');
    }

    if (recruiter.creditBalance < amount) {
      throw new Error('Insufficient credits');
    }

    const newBalance = recruiter.creditBalance - amount;
    await recruiter.update({ creditBalance: newBalance });

    await CreditTransaction.create({
      recruiterId,
      amount,
      type: TransactionType.DEDUCTED_BY_ADMIN,
      reason,
      balanceAfter: newBalance,
    });

    return { balance: newBalance };
  }

  async getTransactionHistory(recruiterId: string) {
    return await CreditTransaction.findAll({
      where: { recruiterId },
      order: [['createdAt', 'DESC']],
    });
  }
}
