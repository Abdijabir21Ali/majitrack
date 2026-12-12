import { Test, TestingModule } from '@nestjs/testing';
import { BreakdownReportsService } from './breakdown-reports.service';

describe('BreakdownReportsService', () => {
  let service: BreakdownReportsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BreakdownReportsService],
    }).compile();

    service = module.get<BreakdownReportsService>(BreakdownReportsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
