import { Test, TestingModule } from '@nestjs/testing';
import { MaintenanceService } from './maintenance.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConflictException } from '@nestjs/common';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('MaintenanceService', () => {
  let service: MaintenanceService;

  const mockPrisma = {
    maintenanceAssignment: {
      findFirst: vi.fn(),
      create: vi.fn(),
    },
    breakdownReport: {
      update: vi.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MaintenanceService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<MaintenanceService>(MaintenanceService);
    
    // Reset mocks before each test
    vi.clearAllMocks();
  });

  it('should throw ConflictException if report already has an active assignment', async () => {
    // Mock Prisma returning an existing assignment
    mockPrisma.maintenanceAssignment.findFirst.mockResolvedValue({ id: '1', status: 'ASSIGNED' });

    await expect(
      service.assign({ reportId: '1', technicianId: '2' }, 'operator-1')
    ).rejects.toThrow(ConflictException);
  });
});
