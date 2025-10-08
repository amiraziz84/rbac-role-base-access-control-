import { Injectable, OnModuleInit, INestApplication } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    // Explicitly cast to "any" to bypass the Prisma type issue
    (this as any).$on('beforeExit', async () => {
      await app.close();
    });
  }
}
