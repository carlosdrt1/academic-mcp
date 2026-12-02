import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckService,
  PrismaHealthIndicator,
} from '@nestjs/terminus';
import { PrismaService } from '../../database/prisma.service.js';

@Controller('health')
export class HealthController {
  constructor(
    private readonly healthService: HealthCheckService,
    private readonly prismaIndicator: PrismaHealthIndicator,
    private readonly prismaService: PrismaService,
  ) {}

  @Get('live')
  @HealthCheck()
  live() {
    return this.healthService.check([]);
  }

  @Get('ready')
  @HealthCheck()
  ready() {
    return this.healthService.check([
      this.prismaIndicator.pingCheck('database', this.prismaService),
    ]);
  }
}
