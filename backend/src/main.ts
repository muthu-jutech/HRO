import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { Sequelize } from 'sequelize';
import { initializeModels } from './core/database/models';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: ['http://localhost:8080', 'http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe());

  // Get Sequelize instance and initialize models
  const sequelize = app.get<Sequelize>('SEQUELIZE');
  initializeModels(sequelize);

  // Sync database (create tables if they don't exist)
  // Disabled sync to avoid conflicts with existing database
  // if (process.env.NODE_ENV === 'development') {
  //   await sequelize.sync({ alter: false });
  //   console.log('Database synchronized');
  // }

  // Increase payload size limit for file uploads
  app.use((req, res, next) => {
    if (req.is('multipart/form-data')) {
      // Multer will handle multipart data
      next();
    } else {
      next();
    }
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}

bootstrap();
