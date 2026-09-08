import { Controller, Post, Body, Get, UseGuards, Request, UseInterceptors } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Post('register/candidate')
  async registerCandidate(
    @Body() body: { email: string; password: string; fullName: string; phone: string }
  ) {
    return this.authService.registerCandidate(body.email, body.password, body.fullName, body.phone);
  }

  @Post('register/recruiter')
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'gstCertificate', maxCount: 1 },
    { name: 'panCard', maxCount: 1 },
    { name: 'addressProof', maxCount: 1 },
    { name: 'aadhaarCard', maxCount: 1 },
  ]))
  async registerRecruiter(
    @Body() body: any,
    @Request() req
  ) {
    const files = req.files as {
      gstCertificate?: any[];
      panCard?: any[];
      addressProof?: any[];
      aadhaarCard?: any[];
    };

    return this.authService.registerRecruiter(
      body.email,
      body.password,
      body.companyName,
      body.contactName,
      body.accountType,
      body.mobileNumber,
      body.location,
      body.address,
      body.gstNumber,
      body.panNumber,
      files
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@Request() req) {
    return {
      user: {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role,
      },
    };
  }
}
