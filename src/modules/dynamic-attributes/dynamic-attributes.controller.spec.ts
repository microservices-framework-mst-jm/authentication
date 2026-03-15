import { Test, TestingModule } from '@nestjs/testing';
import { DynamicAttributesController } from './dynamic-attributes.controller';

describe('DynamicAttributesController', () => {
  let controller: DynamicAttributesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DynamicAttributesController],
    }).compile();

    controller = module.get<DynamicAttributesController>(DynamicAttributesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
