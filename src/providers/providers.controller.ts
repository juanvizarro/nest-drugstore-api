import { Controller } from '@nestjs/common';
import { ProvidersService } from './providers.service';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';
import { BaseController } from 'src/common/controllers/base.controller';
import { Provider } from './entities/provider.entity';

@Controller('providers')
export class ProvidersController extends BaseController<
  Provider,
  CreateProviderDto,
  UpdateProviderDto
> {
  constructor(private readonly providersService: ProvidersService) {
    super(providersService);
  }
}
