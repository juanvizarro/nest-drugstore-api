import { Injectable } from '@nestjs/common';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';
import { BaseService } from 'src/common/services/base.service';
import { Provider } from './entities/provider.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProvidersService extends BaseService<
  Provider,
  CreateProviderDto,
  UpdateProviderDto
> {
  constructor(
    @InjectRepository(Provider)
    private providerRepository: Repository<Provider>,
  ) {
    super(providerRepository);
  }
}
