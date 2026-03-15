import { Test, TestingModule } from '@nestjs/testing';
import { DynamicAttributesService } from './dynamic-attributes.service';

describe('DynamicAttributesService', () => {
  let service: DynamicAttributesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DynamicAttributesService],
    }).compile();

    service = module.get<DynamicAttributesService>(DynamicAttributesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
