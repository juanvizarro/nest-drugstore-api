import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductSubtypesModule } from './product-subtypes/product-subtypes.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LaboratoriesModule } from './laboratories/laboratories.module';
import { ProductTypesModule } from './product-types/product-types.module';
import { ProductsModule } from './products/products.module';
import { UnitsModule } from './units/units.module';
import { ProvidersModule } from './providers/providers.module';
import { ProductUnitModule } from './product-unit/product-unit.module';

@Module({
  imports: [
    LaboratoriesModule,
    ProductTypesModule,
    ProductSubtypesModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST'),
        port: parseInt(config.get('DB_PORT', '3306')),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity.{js,ts}'],
        autoLoadEntities: true,
        synchronize: true, // solo para desarrollo
      }),
    }),
    ProductsModule,
    UnitsModule,
    ProvidersModule,
    ProductUnitModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
