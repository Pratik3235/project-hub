import { Module } from '@nestjs/common';
import { OnModuleInit, StartupModule } from './shared/common';
import { UserModule } from './modules/user-module/user.module';

@Module({
  imports: [StartupModule, OnModuleInit, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
