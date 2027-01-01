import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SitesModule } from './sites/sites.module';
import { EquipmentModule } from './equipment/equipment.module';
import { WorkOrdersModule } from './work-orders/work-orders.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database - PostgreSQL in production, SQLite fallback for demo/sandbox
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => {
        const dbType = process.env.DB_TYPE || 'sqlite';
        if (dbType === 'postgres') {
          return {
            type: 'postgres' as const,
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT, 10) || 5432,
            username: process.env.DB_USERNAME || 'postgres',
            password: process.env.DB_PASSWORD || 'postgres',
            database: process.env.DB_DATABASE || 'gmao_carriere_pro',
            autoLoadEntities: true,
            synchronize: process.env.NODE_ENV !== 'production',
          };
        }
        return {
          type: 'better-sqlite3' as const,
          database: process.env.DB_SQLITE_PATH || 'gmao_carriere_pro.sqlite',
          autoLoadEntities: true,
          synchronize: true,
          // SQLite compatibility: map Postgres types to SQLite-supported ones
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          namingStrategy: undefined,
        };
      },
    }),

    // Feature Modules
    AuthModule,
    UsersModule,
    SitesModule,
    EquipmentModule,
    WorkOrdersModule,
  ],
})
export class AppModule {}
