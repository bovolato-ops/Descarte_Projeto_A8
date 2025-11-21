import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Habilita CORS para permitir que o front‑end se conecte à API
  app.enableCors();
  await app.listen(3000);
  console.log('Aplicação rodando em http://localhost:3000');
}

bootstrap().catch((err) => {
  console.error(err);
});