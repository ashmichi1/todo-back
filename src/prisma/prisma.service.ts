import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    constructor() {
        // Prisma will read the connection string from process.env.DATABASE_URL
        super({ log: ['info', 'warn', 'error'] });
        console.log('DATABASE_URL:', process.env.DATABASE_URL);
    }

    async onModuleInit() {
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }

}
