import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { AidCallsService } from '../aid-calls/aid-calls.service.js';
import { SubmitApplicationDto } from './dto/submit-application.dto.js';
import { ApplicationStatus } from '../../generated/prisma/enums.js';
import { FindApplicationsDto } from './dto/find-applications.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly aidCallsService: AidCallsService,
  ) {}

  async submit(callId: string, dto: SubmitApplicationDto) {
    const aidCall = await this.aidCallsService.findById(callId);

    if (aidCall.status !== 'OPEN') {
      throw new ConflictException('Aid call is not open');
    }

    const now = new Date();
    if (now < aidCall.openAt || now > aidCall.closesAt) {
      throw new ConflictException('Outside the submission window');
    }

    const alreadySubmited = await this.prismaService.application.findFirst({
      where: {
        callId,
        studentId: dto.studentId,
        status: { notIn: [ApplicationStatus.CANCELLED] },
      },
    });

    if (alreadySubmited) {
      throw new ConflictException(
        'Student already has an active application for this call',
      );
    }

    return this.prismaService.application.create({
      data: {
        callId,
        studentId: dto.studentId,
        status: ApplicationStatus.SUBMITTED,
      },
    });
  }

  async findByStudentId(studentId: string, dto: FindApplicationsDto) {
    return this.prismaService.application.findMany({
      where: { studentId, status: dto?.status },
      include: { aidCall: { select: { id: true, title: true, status: true } } },
      orderBy: { submittedAt: 'desc' },
    });
  }

  async findByCall(callId: string, dto: FindApplicationsDto) {
    await this.aidCallsService.findById(callId);

    return this.prismaService.application.findMany({
      where: { callId, status: dto?.status },
      orderBy: { submittedAt: 'desc' },
    });
  }

  async findById(id: string) {
    const application = await this.prismaService.application.findUnique({
      where: { id },
      include: { aidCall: true },
    });

    if (!application) throw new NotFoundException('Application not found');

    return application;
  }

  async updateStatus(id: string, dto: UpdateApplicationStatusDto) {
    const application = await this.findById(id);

    if (application.status !== 'SUBMITTED' || dto.status === 'SUBMITTED') {
      throw new ConflictException(
        `Cannot move application from ${application.status} to ${dto.status}`,
      );
    }

    return this.prismaService.application.update({
      where: { id },
      data: {
        status: dto.status,
      },
    });
  }
}
