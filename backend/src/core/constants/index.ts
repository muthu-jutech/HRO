// Application Constants
export const APP_NAME = 'TalentGrid';
export const APP_VERSION = '1.0.0';

// Error Codes
export enum ErrorCode {
  SUCCESS = 'EM100',
  CREATED = 'EM104',
  UPDATED = 'EM105',
  DELETED = 'EM127',
  BAD_REQUEST = 'EM103',
  UNAUTHORIZED = 'EM108',
  FORBIDDEN = 'EM110',
  NOT_FOUND = 'EM111',
  INTERNAL_ERROR = 'EM100',
  OTP_SENT = 'EM107',
  OTP_WRONG = 'EM109',
  ACCOUNT_DISABLED = 'EM134',
}

// HTTP Status Codes
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_SERVER_ERROR = 500,
}

// User Roles
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  RECRUITER = 'recruiter',
  CANDIDATE = 'candidate',
}

// Recruiter Status
export enum RecruiterStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  DECLINED = 'declined',
  SUSPENDED = 'suspended',
}

// Job Types
export enum JobType {
  FULL_TIME = 'full_time',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
  INTERNSHIP = 'internship',
  FREELANCE = 'freelance',
}

// Application Status
export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  HIRED = 'hired',
}

// Transaction Types
export enum TransactionType {
  PURCHASE = 'purchase',
  REFUND = 'refund',
  ADDED_BY_ADMIN = 'added_by_admin',
  DEDUCTED_BY_ADMIN = 'deducted_by_admin',
}
