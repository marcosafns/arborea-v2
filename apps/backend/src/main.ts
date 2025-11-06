import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      // ignora campos não definidos no DTO
      forbidNonWhitelisted: true, // dá erro se mandar campo inválido
      transform: true,      // transforma tipos automaticamente
    }),
  );

  await app.listen(3000);
}
bootstrap();
