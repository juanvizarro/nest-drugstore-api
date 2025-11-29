import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductSubtype } from './product-subtype.entity';
import { INestApplication } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Repository } from 'typeorm';

describe('ProductSubtype Entity', () => {
  let app: INestApplication;
  let repository: Repository<ProductSubtype>;

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [ProductSubtype],
          synchronize: true,
          logging: false,
        }),
        TypeOrmModule.forFeature([ProductSubtype]),
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    repository = moduleRef.get('ProductSubtypeRepository');
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(async () => {
    await repository.clear();
  });

  it('should set id, createdAt and updatedAt on insert', async () => {
    const entity = repository.create({ name: 'test' });
    const saved = await repository.save(entity);

    expect(saved.id).toBeDefined();
    expect(saved.createdAt).toBeInstanceOf(Date);
    expect(saved.updatedAt).toBeInstanceOf(Date);
    expect(saved.deletedAt).toBeNull();
  });

  it('should update updatedAt on update', async () => {
    const entity = repository.create({ name: 'test' });
    const saved = await repository.save(entity);

    saved.name = 'Updated';
    const updated = await repository.save(saved);

    expect(updated.updatedAt.getTime()).toBeGreaterThan(saved.updatedAt.getTime());
  });

  it('should set deletedAt on soft delete', async () => {
    const entity = repository.create({ name: 'to delete' });
    const saved = await repository.save(entity);
    await repository.softDelete(saved.id);

    const softDeleted = await repository.findOne({
      where: { id: saved.id },
      withDeleted: true,
    });

    expect(softDeleted).not.toBeNull();
    expect(softDeleted!.deletedAt).toBeInstanceOf(Date);
  });
});
