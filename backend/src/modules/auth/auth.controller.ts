import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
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
  async registerRecruiter(
    @Body() body: { email: string; password: string; companyName: string; contactName: string; accountType: string }
  ) {
    return this.authService.registerRecruiter(body.email, body.password, body.companyName, body.contactName, body.accountType);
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
