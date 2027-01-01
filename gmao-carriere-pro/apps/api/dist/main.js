"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('GMAO Carrière Pro API')
        .setDescription('Enterprise CMMS/GMAO API for Mining & Quarry Operations')
        .setVersion('1.0')
        .addTag('auth', 'Authentication endpoints')
        .addTag('users', 'User management')
        .addTag('sites', 'Multi-site management')
        .addTag('equipment', 'Equipment & Asset Management (EAM)')
        .addTag('work-orders', 'Work Order Management (CMMS Core)')
        .addTag('maintenance-plans', 'Preventive & Predictive Maintenance')
        .addTag('inventory', 'Spare Parts & Inventory')
        .addTag('iot', 'IoT Sensor Data')
        .addTag('analytics', 'KPIs & Analytics')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api-docs', app, document);
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT', 3000);
    await app.listen(port);
    console.log(`🚀 GMAO Carrière Pro API running on: http://localhost:${port}`);
    console.log(`📚 API Documentation: http://localhost:${port}/api-docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map