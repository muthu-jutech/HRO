import { DataTypes, Model } from 'sequelize';
import { TransactionType } from '../../constants';

export class CreditTransaction extends Model {
  public id!: string;
  public recruiterId!: string;
  public amount!: number;
  public type!: TransactionType;
  public reason!: string;
  public balanceAfter!: number;
  public createdAt!: Date;
}

export const CreditTransactionModel = {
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
  amount: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM(...Object.values(TransactionType)),
    allowNull: true,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  balanceAfter: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW,
  },
};
