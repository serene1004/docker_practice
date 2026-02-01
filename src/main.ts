import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Bind to all interfaces so container networking works
  await app.listen(3000, '0.0.0.0');
}

bootstrap();
