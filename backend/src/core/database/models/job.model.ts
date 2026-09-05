import { DataTypes, Model } from 'sequelize';
import { JobType } from '../../constants';

export class Job extends Model {
  public id!: string;
  public recruiterId!: string;
  public title!: string;
  public description!: string;
  public location!: string;
  public type!: JobType;
  public experience!: string;
  public salary!: string;
  public skills!: string[];
  public isActive!: boolean;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export const JobModel = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  recruiterId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'recruiters',
      key: 'id',
    },
  },
  title: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM(...Object.values(JobType)),
    allowNull: true,
  },
  experience: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  salary: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  skills: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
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
