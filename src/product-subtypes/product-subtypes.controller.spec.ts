import { Test, TestingModule } from '@nestjs/testing';
import { ProductSubtypesController } from './product-subtypes.controller';
import { ProductSubtypesService } from './product-subtypes.service';

describe('ProductSubtypesController', () => {
  let controller: ProductSubtypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductSubtypesController],
      providers: [ProductSubtypesService],
    }).compile();

    controller = module.get<ProductSubtypesController>(ProductSubtypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
