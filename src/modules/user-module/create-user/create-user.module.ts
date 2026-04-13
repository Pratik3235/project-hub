import { Module } from '@nestjs/common';
import { CreateUserService } from './create-user.service';
import { CreateUserController } from './create-user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@entities/user-entities';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [CreateUserController],
  providers: [CreateUserService],
  exports: [CreateUserService],
})
export class CreateUserModule {}
