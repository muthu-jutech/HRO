import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './core/database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CandidatesModule } from './modules/candidates/candidates.module';
import { RecruitersModule } from './modules/recruiters/recruiters.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { ApplicationsModule } from './modules/applications/applications.module';
import { CreditsModule } from './modules/credits/credits.module';
import { EmailModule } from './modules/email/email.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    CandidatesModule,
    RecruitersModule,
    JobsModule,
    ApplicationsModule,
    CreditsModule,
    EmailModule,
    AdminModule,
  ],
})
export class AppModule {}
