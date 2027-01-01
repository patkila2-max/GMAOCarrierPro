"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const sites_module_1 = require("./sites/sites.module");
const equipment_module_1 = require("./equipment/equipment.module");
const work_orders_module_1 = require("./work-orders/work-orders.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: () => {
                    const dbType = process.env.DB_TYPE || 'sqlite';
                    if (dbType === 'postgres') {
                        return {
                            type: 'postgres',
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
                        type: 'better-sqlite3',
                        database: process.env.DB_SQLITE_PATH || 'gmao_carriere_pro.sqlite',
                        autoLoadEntities: true,
                        synchronize: true,
                        entities: [__dirname + '/**/*.entity{.ts,.js}'],
                        namingStrategy: undefined,
                    };
                },
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            sites_module_1.SitesModule,
            equipment_module_1.EquipmentModule,
            work_orders_module_1.WorkOrdersModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map