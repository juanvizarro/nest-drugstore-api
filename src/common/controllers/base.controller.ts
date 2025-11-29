import { Body, Post, Get, Query, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { BaseService } from '../services/base.service';
import { PaginationQueryDto } from '../dto/pagination-query.dto';
import { DeepPartial, ObjectLiteral } from 'typeorm';

interface HasId {
  id: number;
}

export class BaseController<
  T extends ObjectLiteral & HasId,
  CreateDto extends DeepPartial<T> = DeepPartial<T>,
  UpdateDto extends DeepPartial<T> = DeepPartial<T>,
> {
  constructor(private readonly service: BaseService<T>) {}

  @Post()
  async create(@Body() createDto: CreateDto) {
    return this.service.create(createDto);
  }

  @Get()
  async findAll(@Query() pagination: PaginationQueryDto) {
    return this.service.findPaginated(pagination);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateDto) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
