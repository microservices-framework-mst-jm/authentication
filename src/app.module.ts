import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import databaseConfig from './config/database.config';
import { UserGroupsModule } from './modules/user-groups/user-groups.module';
import { DynamicAttributesModule } from './modules/dynamic-attributes/dynamic-attributes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes ConfigService available everywhere
      envFilePath: `.env`, // path to your .env file
      load: [databaseConfig], // optional: load additional config objects
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        synchronize: true,
        autoLoadEntities: true,
      }),
    }),
    UsersModule,
    UserGroupsModule,
    RolesModule,
    PermissionsModule,
    DynamicAttributesModule,
  ],
  controllers: [AppController, ],
  providers: [AppService, ],
})
export class AppModule {}
