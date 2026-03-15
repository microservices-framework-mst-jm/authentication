import { Test, TestingModule } from '@nestjs/testing';
import { ImportUsersService } from './import-users.service';

describe('ImportUsersService', () => {
  let service: ImportUsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImportUsersService],
    }).compile();

    service = module.get<ImportUsersService>(ImportUsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
