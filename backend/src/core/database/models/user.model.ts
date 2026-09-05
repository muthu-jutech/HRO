import { DataTypes, Model } from 'sequelize';
import { UserRole } from '../../constants';

export class User extends Model {
  public id!: string;
  public email!: string;
  public password!: string;
  public role!: UserRole;
  public isEmailVerified!: boolean;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export const UserModel = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  role: {
    type: DataTypes.ENUM(...Object.values(UserRole)),
    allowNull: true,
    defaultValue: UserRole.CANDIDATE,
  },
  isEmailVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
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
