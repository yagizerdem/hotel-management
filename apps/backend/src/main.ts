import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { StandardSchemaValidationPipe } from '@nestjs/common';
import { ApiResponseInterceptor } from './lib/api-response.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.useGlobalInterceptors(
    new ApiResponseInterceptor(app.get(HttpAdapterHost)),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
