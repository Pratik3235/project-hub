import { Module } from '@nestjs/common';
import { EnsureSuperAdminModule } from './ensure-super-admin/ensure-super-admin.module';

@Module({
  imports: [EnsureSuperAdminModule],
  controllers: [],
  providers: [],
})
export class OnModuleInit {}
