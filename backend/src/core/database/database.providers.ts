import { Sequelize } from 'sequelize';
import { ConfigService } from '@nestjs/config';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async (configService: ConfigService) => {
      const sequelize = new Sequelize({
        dialect: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        logging: configService.get('NODE_ENV') === 'development' ? console.log : false,
        pool: {
          max: 5,
          min: 0,
          acquire: 60000,
          idle: 10000,
        },
        retry: {
          max: 10,
          timeout: 10000,
        },
      });

      // Retry connection logic for Railway database startup
      let retries = 10;
      let connected = false;
      
      while (retries > 0 && !connected) {
        try {
          await sequelize.authenticate();
          console.log('Database connection established successfully.');
          connected = true;
        } catch (error) {
          retries--;
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.log(`Database connection failed. Retries remaining: ${retries}`);
          console.log(`Error: ${errorMessage}`);
          
          if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds before retry
          } else {
            console.error('Failed to connect to database after maximum retries.');
            throw error;
          }
        }
      }

      // Initialize models and sync schema with alter: true to align column names (camelCase vs snake_case)
      const { initializeModels } = require('./models');
      initializeModels(sequelize);
      console.log('Database models initialized successfully.');
      
      // Disabled sync to avoid constraint conflicts
      // await sequelize.sync({ alter: true });
      // console.log('Database schema synchronized successfully with { alter: true }.');

      return sequelize;
    },
    inject: [ConfigService],
  },
];
