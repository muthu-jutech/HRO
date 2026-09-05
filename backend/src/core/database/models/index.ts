import { Sequelize } from 'sequelize';
import { User, UserModel } from './user.model';
import { Candidate, CandidateModel } from './candidate.model';
import { Recruiter, RecruiterModel } from './recruiter.model';
import { Job, JobModel } from './job.model';
import { Application, ApplicationModel } from './application.model';
import { CreditTransaction, CreditTransactionModel } from './credit-transaction.model';

export const initializeModels = (sequelize: Sequelize) => {
  User.init(UserModel, { sequelize, modelName: 'User', tableName: 'users', underscored: true });
  Candidate.init(CandidateModel, { sequelize, modelName: 'Candidate', tableName: 'candidates', underscored: true });
  Recruiter.init(RecruiterModel, { sequelize, modelName: 'Recruiter', tableName: 'recruiters', underscored: true });
  Job.init(JobModel, { sequelize, modelName: 'Job', tableName: 'jobs', underscored: true });
  Application.init(ApplicationModel, { sequelize, modelName: 'Application', tableName: 'applications', underscored: true });
  CreditTransaction.init(CreditTransactionModel, { sequelize, modelName: 'CreditTransaction', tableName: 'credit_transactions', underscored: true });

  // Define associations
  User.hasOne(Candidate, { foreignKey: 'userId', as: 'candidate' });
  Candidate.belongsTo(User, { foreignKey: 'userId', as: 'user' });

  User.hasOne(Recruiter, { foreignKey: 'userId', as: 'recruiter' });
  Recruiter.belongsTo(User, { foreignKey: 'userId', as: 'user' });

  Recruiter.hasMany(Job, { foreignKey: 'recruiterId', as: 'jobs' });
  Job.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

  Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
  Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

  Candidate.hasMany(Application, { foreignKey: 'candidateId', as: 'applications' });
  Application.belongsTo(Candidate, { foreignKey: 'candidateId', as: 'candidate' });

  Recruiter.hasMany(CreditTransaction, { foreignKey: 'recruiterId', as: 'creditTransactions' });
  CreditTransaction.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

  return { User, Candidate, Recruiter, Job, Application, CreditTransaction };
};

export { User, Candidate, Recruiter, Job, Application, CreditTransaction };
