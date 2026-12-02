import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Body,
  BadRequestException,
  DefaultValuePipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { JadwalService } from './jadwal.service.js';

@ApiTags('Jadwal')
@Controller('api/jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Get()
  @ApiOperation({ summary: 'Ambil jadwal dengan pagination' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10, maximum: 100 })
  @ApiOkResponse({ description: 'Daftar jadwal berhasil diambil.' })
  @ApiBadRequestResponse({ description: 'Page atau limit tidak valid.' })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    if (page < 1 || limit < 1 || limit > 100) {
      throw new BadRequestException('Page minimal 1 dan limit harus 1 sampai 100.');
    }
    return this.jadwalService.findAll(page, limit);
  }

  @Get(':hari')
  @ApiOperation({ summary: 'Ambil jadwal untuk satu hari' })
  @ApiParam({ name: 'hari', example: 'Senin' })
  @ApiOkResponse({ description: 'Jadwal hari tersebut berhasil diambil.' })
  @ApiNotFoundResponse({ description: 'Jadwal untuk hari tidak ditemukan.' })
  async findByHari(@Param('hari') hari: string) {
    const hasil = await this.jadwalService.findByHari(hari);
    if (hasil.length === 0) {
      throw new NotFoundException(
        `Jadwal untuk hari "${hari}" tidak ditemukan.`,
      );
    }
    return hasil;
  }

  @Post()
  @ApiOperation({ summary: 'Simpan jadwal baru' })
  @ApiCreatedResponse({ description: 'Jadwal berhasil disimpan.' })
  @ApiBadRequestResponse({ description: 'Data wajib tidak valid atau kosong.' })
  @ApiConflictResponse({ description: 'Jadwal pada hari dan jam itu sudah ada.' })
  create(@Body() data: CreateJadwalDto) {
    return this.jadwalService.create(data);
  }
}
