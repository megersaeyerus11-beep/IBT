import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { setSourceMapsEnabled } from 'node:process';
import { setGlobalProxyFromEnv } from 'node:http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
app.setGlobalPrefix('api',
    {exclude: ['/']}) 
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
