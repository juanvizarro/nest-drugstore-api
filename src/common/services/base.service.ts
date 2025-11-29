import { NotFoundException } from '@nestjs/common';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import { PaginationQueryDto } from '../dto/pagination-query.dto';
import { PaginationResult } from '../interfaces/pagination.interface';
import { getPagination } from '../helpers/paginate';

interface HasId {
  id: number;
}

export class BaseService<
  T extends ObjectLiteral & HasId,
  CreateDto extends DeepPartial<T> = DeepPartial<T>,
  UpdateDto extends DeepPartial<T> = DeepPartial<T>,
> {
  constructor(protected readonly repository: Repository<T>) {}

  protected beforeCreate(data: DeepPartial<T>): Promise<DeepPartial<T>> {
    return Promise.resolve(data);
  }

  protected beforeUpdate(data: DeepPartial<T>): Promise<DeepPartial<T>> {
    return Promise.resolve(data);
  }

  async findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async findPaginated(pagination: PaginationQueryDto): Promise<PaginationResult<T>> {
    const { take, skip } = getPagination(pagination.page, pagination.limit);
    const [data, total] = await this.repository.findAndCount({
      take,
      skip,
      order: { id: 'ASC' } as FindOptionsOrder<T>,
    });

    return {
      data,
      total,
      page: pagination.page || 1,
      lasPage: Math.ceil(total / take),
    };
  }

  async findOne(id: number): Promise<T> {
    const entity = await this.repository.findOneBy({
      id,
    } as FindOptionsWhere<T>);
    if (!entity) {
      throw new NotFoundException(`Entity #${id} not found`);
    }
    return entity;
  }

  async create(data: CreateDto): Promise<T> {
    const resolvedData = await this.beforeCreate(data);
    const entity = this.repository.create(resolvedData);
    return this.repository.save(entity);
  }

  async update(id: number, data: UpdateDto): Promise<T> {
    const entity = await this.findOne(id);
    const resolvedData = await this.beforeUpdate(data);
    const updatedEntity = this.repository.merge(entity, resolvedData);
    return this.repository.save(updatedEntity);
  }

  async remove(id: number) {
    const entity = await this.findOne(id);
    return this.repository.softDelete(entity);
  }
}
