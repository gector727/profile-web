import { ConflictException, Injectable } from '@nestjs/common';
import type { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

function isUniqueConstraintError(
  error: unknown,
): error is Error & { code: string } {
  return (
    error instanceof Error &&
    'code' in error &&
    error.code === 'P2002'
  );
}

@Injectable()
export class JadwalService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.jadwal.findMany({
        skip,
        take: limit,
        orderBy: [{ hari: 'asc' }, { jam: 'asc' }],
      }),
      this.prisma.jadwal.count(),
    ]);

    return {
      data,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }

  findByHari(hari: string) {
    return this.prisma.jadwal.findMany({
      where: { hari: { equals: hari, mode: 'insensitive' } },
      orderBy: { jam: 'asc' },
    });
  }

  async create(data: CreateJadwalDto) {
    try {
      return await this.prisma.jadwal.create({ data });
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ConflictException(
          'Jadwal untuk hari dan jam tersebut sudah ada.',
        );
      }

      throw error;
    }
  }
}
