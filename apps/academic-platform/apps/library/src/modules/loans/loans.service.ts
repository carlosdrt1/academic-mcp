import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { CreateLoanDto } from './dto/create-loan.dto.js';
import { FindLoansDto } from './dto/find-loans.dto.js';
import { LoanStatus } from '../../generated/prisma/index.js';

@Injectable()
export class LoansService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateLoanDto) {
    const dueDate = new Date(dto.dueDate);

    if (dueDate <= new Date()) {
      throw new BadRequestException('Due date must be in the future');
    }

    return this.prismaService.$transaction(async (tx) => {
      const material = await tx.material.findUnique({
        where: { id: dto.materialId },
      });

      if (!material) throw new NotFoundException('Material not found');

      if (material.campusId !== dto.campusId) {
        throw new BadRequestException(
          'Material does not belong to the informed campus',
        );
      }

      const stockUpdate = await tx.material.updateMany({
        where: {
          id: dto.materialId,
          availableQuantity: { gt: 0 },
        },
        data: { availableQuantity: { decrement: 1 } },
      });

      if (stockUpdate.count === 0) {
        throw new BadRequestException('No copies available for loan');
      }

      return tx.loan.create({
        data: {
          userId: dto.userId,
          materialId: dto.materialId,
          dueDate,
          campusId: dto.campusId,
        },
        include: { material: true },
      });
    });
  }

  async findAll(dto: FindLoansDto) {
    return this.prismaService.loan.findMany({
      where: {
        userId: dto?.userId,
        materialId: dto?.materialId,
        status: dto?.status,
        campusId: dto?.campusId,
      },
      include: { material: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const loan = await this.prismaService.loan.findUnique({
      where: { id },
      include: { material: true },
    });

    if (!loan) throw new NotFoundException('Loan not found');

    return loan;
  }

  async returnLoan(id: string) {
    return this.prismaService.$transaction(async (tx) => {
      const loan = await tx.loan.findUnique({ where: { id } });

      if (!loan) throw new NotFoundException('Loan not found');

      if (
        loan.status !== LoanStatus.ACTIVE &&
        loan.status !== LoanStatus.OVERDUE
      ) {
        throw new BadRequestException(
          'Loan cannot be returned in its current status',
        );
      }

      await tx.material.update({
        where: { id: loan.materialId },
        data: { availableQuantity: { increment: 1 } },
      });

      return tx.loan.update({
        where: { id },
        data: {
          status: LoanStatus.RETURNED,
          returnedAt: new Date(),
        },
        include: { material: true },
      });
    });
  }

  async cancel(id: string) {
    return this.prismaService.$transaction(async (tx) => {
      const loan = await tx.loan.findUnique({ where: { id } });

      if (!loan) throw new NotFoundException('Loan not found');

      if (loan.status !== LoanStatus.ACTIVE) {
        throw new BadRequestException('Only active loans can be cancelled');
      }

      await tx.material.update({
        where: { id: loan.materialId },
        data: { availableQuantity: { increment: 1 } },
      });

      return tx.loan.update({
        where: { id },
        data: { status: LoanStatus.CANCELLED },
        include: { material: true },
      });
    });
  }
}
