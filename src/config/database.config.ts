import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  type: 'postgres', // or 'mysql', 'mariadb', etc.
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT ?? ``, 10) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'mydb',
  synchronize: true, // set to false in production
  autoLoadEntities: true,
}));
