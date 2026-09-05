import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { Sequelize } from 'sequelize';
import { initializeModels } from './core/database/models';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe());

  // Get Sequelize instance and initialize models
  const sequelize = app.get<Sequelize>('SEQUELIZE');
  initializeModels(sequelize);

  // Sync database (create tables if they don't exist)
  if (process.env.NODE_ENV === 'development') {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
  }

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}

bootstrap();
