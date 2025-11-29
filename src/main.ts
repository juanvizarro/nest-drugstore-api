import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // transformar el body a la entidad
      whitelist: true, // quitar propiedades que no sean de la entidad
      forbidNonWhitelisted: true, // lanzar error si se envian propiedades que no sean de la entidad
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
