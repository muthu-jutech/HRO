import { Injectable } from '@nestjs/common';
import { EmailService } from '../../core/utils/email.service';

@Injectable()
export class EmailModuleService {
  constructor(private emailService: EmailService) {}

  async sendVerificationEmail(email: string, code: string) {
    return this.emailService.sendVerificationEmail(email, code);
  }

  async sendVerificationEmailDev(email: string) {
    return this.emailService.sendVerificationEmailDev(email);
  }
}