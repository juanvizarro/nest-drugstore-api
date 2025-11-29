import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DataSource } from 'typeorm';
import { Provider } from '../providers/entities/provider.entity';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  const providerRepository = dataSource.getRepository(Provider);

  const exists = await providerRepository.count();
  if (exists === 0) {
    await providerRepository.save([
      {
        name: 'Proveedor A',
        address: 'Av. Siempre Viva 123',
        phone: '987654321',
        email: 'proveedora@example.com',
        ruc: '20123456789',
      },
    ]);
    console.log('Seed data inserted.');
  } else {
    console.log('Seed already exists.');
  }

  await app.close();
}
bootstrap();
