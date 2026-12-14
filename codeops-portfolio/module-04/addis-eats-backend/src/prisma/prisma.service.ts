
import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(configService: ConfigService) {
    const adapter = new PrismaMariaDb({
      host: configService.getOrThrow<string>('DB_HOST'),
      port: Number(configService.get<string>('DB_PORT') ?? 3306),
      user: configService.getOrThrow<string>('DB_USER'),
      password: configService.get<string>('DB_PASSWORD') ?? '',
      database: configService.getOrThrow<string>('DB_NAME'),
      connectionLimit: 5,
    });

    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('MySQL database connected successfully!');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
