import 'reflect-metadata';

import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { IoAdapter } from '@nestjs/platform-socket.io';

import { AppModule } from './app.module';
import { API_PREFIX } from './common/versioning/api-version';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const logger = new Logger('Bootstrap');
  const port = Number(process.env.PORT ?? '3000');
  const prefix = process.env.API_PREFIX ?? API_PREFIX;

  app.useWebSocketAdapter(new IoAdapter(app));
  app.setGlobalPrefix(prefix);
  app.enableVersioning({ type: VersioningType.URI });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true
    })
  );
  app.enableCors({
    origin: true,
    credentials: true
  });

  await app.listen(port);
  logger.log(`HTTP listening at http://localhost:${port}/${prefix}/v1/health`);
}

void bootstrap();
