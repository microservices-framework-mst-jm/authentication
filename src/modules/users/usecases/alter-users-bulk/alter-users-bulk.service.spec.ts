import { Test, TestingModule } from '@nestjs/testing';
import { AlterUsersBulkService } from './alter-users-bulk.service';

describe('AlterUsersBulkService', () => {
  let service: AlterUsersBulkService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AlterUsersBulkService],
    }).compile();

    service = module.get<AlterUsersBulkService>(AlterUsersBulkService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
