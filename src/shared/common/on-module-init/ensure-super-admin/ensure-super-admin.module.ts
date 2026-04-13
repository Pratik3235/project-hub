import { Module } from '@nestjs/common';
import { EnsureSuperAdminService } from './ensure-super-admin.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@entities/user-entities';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [],
  providers: [EnsureSuperAdminService],
})
export class EnsureSuperAdminModule {}
