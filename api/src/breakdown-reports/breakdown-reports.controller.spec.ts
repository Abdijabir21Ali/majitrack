import { Test, TestingModule } from '@nestjs/testing';
import { BreakdownReportsController } from './breakdown-reports.controller';

describe('BreakdownReportsController', () => {
  let controller: BreakdownReportsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BreakdownReportsController],
    }).compile();

    controller = module.get<BreakdownReportsController>(BreakdownReportsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
