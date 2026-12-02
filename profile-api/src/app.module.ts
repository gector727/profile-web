import { Module } from '@nestjs/common';
import { JadwalModule } from './jadwal/jadwal.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, JadwalModule],
})
export class AppModule {}
