/* eslint-disable @typescript-eslint/unbound-method */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as express from 'express';
import * as os from 'os';
import Color from 'colors';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    app.use(express.json({ limit: '20mb' }));

    app.setGlobalPrefix('api');

    const hostAddress = Object.values(os.networkInterfaces())
      .flat()
      .filter((item): item is os.NetworkInterfaceInfo => item !== undefined)
      .filter(({ family, internal }) => family === 'IPv4' && !internal)
      .map(({ address }) => address);

    const port = configService.get<number>('PORT', 3000);

    await app.listen(port);

    Logger.log(
      Color.magenta(
        `
  ===================================================================
       Server started successfully and running on port ${hostAddress[0]}:${port}
  ===================================================================  
    `,
      ).bold,
    );
  } catch (error: any) {
    Logger.error('Failed to start server', error?.message);
    process.exit(1);
  }
}
void bootstrap();
