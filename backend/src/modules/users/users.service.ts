import { Injectable, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize';
import { User } from '../../core/database/models';

@Injectable()
export class UsersService {
  constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {
    // Initialize models if not already done
    if (!User.sequelize) {
      const { initializeModels } = require('../../core/database/models');
      initializeModels(this.sequelize);
    }
  }

  async create(userData: { email: string; password: string; role: string }) {
    return await User.create(userData);
  }

  async findByEmail(email: string) {
    return await User.findOne({ where: { email } });
  }

  async findById(id: string) {
    return await User.findByPk(id);
  }

  async findAll() {
    return await User.findAll();
  }
}
