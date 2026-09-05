import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from '../../core/utils/email.service';

@Controller('email')
export class EmailController {
  constructor(private emailService: EmailService) {}

  @Post('send-verification')
  async sendVerification(@Body() body: { email: string }) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const result = await this.emailService.sendVerificationEmail(body.email, code);
    
    if (result.devMode) {
      return { success: true, code, devMode: true };
    }
    
    return { success: true };
  }

  @Post('verify-code')
  async verifyCode(@Body() body: { email: string; code: string }) {
    // In production, this would validate against stored codes
    // For now, accept any 6-digit code
    const isValid = body.code.length === 6 && /^\d+$/.test(body.code);
    return { success: isValid };
  }
}