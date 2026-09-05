import { DataTypes, Model } from 'sequelize';
import { ApplicationStatus } from '../../constants';

export class Application extends Model {
  public id!: string;
  public jobId!: string;
  public candidateId!: string;
  public status!: ApplicationStatus;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export const ApplicationModel = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  jobId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'jobs',
      key: 'id',
    },
  },
  candidateId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'candidates',
      key: 'id',
    },
  },
  status: {
    type: DataTypes.ENUM(...Object.values(ApplicationStatus)),
    allowNull: true,
    defaultValue: ApplicationStatus.PENDING,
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
