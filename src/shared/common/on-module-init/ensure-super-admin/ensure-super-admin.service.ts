/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { User, UserType } from '@entities/user-entities';
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class EnsureSuperAdminService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.ensureSuperAdmin();
  }

  async ensureSuperAdmin() {
    try {
      const existingAdmin = await this.userRepo.findOne({
        where: { userType: UserType.SUPER_ADMIN },
      });

      if (existingAdmin) {
        return true;
      }

      const password = process.env.ADMIN_PASSWORD;
      const userEmail = process.env.ADMIN_EMAIL;
      const encrypted = await bcrypt.hash(password, 10);

      const superAdminUser = {
        designation: 'Director',
        firstName: 'super',
        isActive: true,
        isDeleted: false,
        isforget: false,
        lastName: 'admin',
        phone: '0000000000',
        userType: UserType.SUPER_ADMIN,
        email: userEmail,
        password: encrypted,
        username: 'Super Admin',
        userTokens: [],
      };
      await this.userRepo.save(superAdminUser);
      return true;
    } catch (error: any) {
      Logger.error('Error While On Module Init', error?.message);
    }
  }
}
