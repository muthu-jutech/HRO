import { DataTypes, Model } from 'sequelize';
import { RecruiterStatus } from '../../constants';

export class Recruiter extends Model {
  public id!: string;
  public userId!: string;
  public companyName!: string;
  public contactName!: string;
  public phone!: string;
  public accountType!: string;
  public industry?: string;
  public companySize?: string;
  public website?: string;
  public description?: string;
  public status!: RecruiterStatus;
  public creditBalance!: number;
  public declineMessage?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export const RecruiterModel = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  contactName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  accountType: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  industry: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  companySize: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  website: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM(...Object.values(RecruiterStatus)),
    allowNull: false,
    defaultValue: RecruiterStatus.PENDING,
  },
  creditBalance: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  declineMessage: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW,
  },
};
