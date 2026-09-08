import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { CandidatesService } from '../candidates/candidates.service';
import { RecruitersService } from '../recruiters/recruiters.service';
import { UserRole } from '../../core/constants';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private candidatesService: CandidatesService,
    private recruitersService: RecruitersService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      console.log('User not found for email:', email);
      throw new UnauthorizedException('Invalid credentials');
    }

    console.log('User found:', email, 'Role:', user.role);
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log('Password valid:', isPasswordValid);
    
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password: _, ...result } = user;
    return result;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    console.log('User from validateUser:', user);
    console.log('User dataValues:', user.dataValues);
    
    const userId = user.id || user.dataValues?.id;
    const userEmail = user.email || user.dataValues?.email;
    const userRole = user.role || user.dataValues?.role;
    
    // For recruiters, check their approval status
    if (userRole === 'recruiter') {
      const recruiter = await this.recruitersService.findByUserId(userId);
      console.log('Recruiter status check:', recruiter);
      
      if (!recruiter) {
        throw new UnauthorizedException('Recruiter profile not found');
      }
      
      const recruiterStatus = recruiter.status || recruiter.dataValues?.status;
      console.log('Recruiter status:', recruiterStatus);
      
      if (recruiterStatus !== 'approved') {
        throw new UnauthorizedException('Recruiter account is not approved. Status: ' + recruiterStatus);
      }
    }
    
    const payload = { email: userEmail, sub: userId, role: userRole };
    const response = {
      access_token: this.jwtService.sign(payload),
      user: {
        id: userId,
        email: userEmail,
        role: userRole,
      },
    };
    console.log('Backend returning:', response);
    return response;
  }

  async registerCandidate(email: string, password: string, fullName: string, phone: string) {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await this.usersService.create({
        email,
        password: hashedPassword,
        role: UserRole.CANDIDATE,
      });

      // Create candidate profile
      await this.candidatesService.create({
        userId: user.id,
        fullName,
        phone,
        skills: [],
        experience: '0 – 1 years',
        location: '',
        resumeUrl: '',
      });

      const payload = { email: user.email, sub: user.id, role: user.role };
      return {
        access_token: this.jwtService.sign(payload),
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      };
    } catch (error: any) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new UnauthorizedException('Email already registered');
      }
      throw error;
    }
  }

  async registerRecruiter(
    email: string,
    password: string,
    companyName: string,
    contactName: string,
    accountType: string,
    mobileNumber?: string,
    location?: string,
    address?: string,
    gstNumber?: string,
    panNumber?: string,
    files?: {
      gstCertificate?: any[];
      panCard?: any[];
      addressProof?: any[];
      aadhaarCard?: any[];
    }
  ) {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await this.usersService.create({
        email,
        password: hashedPassword,
        role: UserRole.RECRUITER,
      });

      // Create recruiter profile with all details
      const recruiterData: any = {
        userId: user.id,
        companyName,
        contactName,
        accountType,
        status: 'pending',
        creditBalance: 0,
      };

      // Add optional fields if provided
      if (mobileNumber) recruiterData.phone = mobileNumber;
      if (location) recruiterData.location = location;
      if (address) recruiterData.address = address;
      if (gstNumber) recruiterData.gstNumber = gstNumber;
      if (panNumber) recruiterData.panNumber = panNumber;

      // Process uploaded files
      if (files) {
        if (files.gstCertificate && files.gstCertificate.length > 0) {
          const gstFile = files.gstCertificate[0];
          recruiterData.gstCertificateUrl = gstFile.path || gstFile.filename || gstFile.originalname;
          console.log('GST Certificate uploaded:', gstFile.originalname);
        }
        if (files.panCard && files.panCard.length > 0) {
          const panFile = files.panCard[0];
          recruiterData.panCardUrl = panFile.path || panFile.filename || panFile.originalname;
          console.log('PAN Card uploaded:', panFile.originalname);
        }
        if (files.addressProof && files.addressProof.length > 0) {
          const addressFile = files.addressProof[0];
          recruiterData.addressProofUrl = addressFile.path || addressFile.filename || addressFile.originalname;
          console.log('Address Proof uploaded:', addressFile.originalname);
        }
        if (files.aadhaarCard && files.aadhaarCard.length > 0) {
          const aadhaarFile = files.aadhaarCard[0];
          recruiterData.aadhaarCardUrl = aadhaarFile.path || aadhaarFile.filename || aadhaarFile.originalname;
          console.log('Aadhaar Card uploaded:', aadhaarFile.originalname);
        }
      }

      await this.recruitersService.create(recruiterData);

      const payload = { email: user.email, sub: user.id, role: user.role };
      return {
        access_token: this.jwtService.sign(payload),
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      };
    } catch (error: any) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new UnauthorizedException('Email already registered');
      }
      throw error;
    }
  }
}
