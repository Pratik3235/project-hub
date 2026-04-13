/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { CreateUserRequestDto, CreateUserResponseDto } from '@assets/dto';
import { errorResponse, GenericResponse, sendResponse } from '@common/http';
import { User } from '@entities/user-entities';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CreateUserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}
  async createUser(
    dto: CreateUserRequestDto,
  ): Promise<GenericResponse<CreateUserResponseDto | null>> {
    try {
      const { password } = dto;

      const encrypted = await bcrypt.hash(password, 10);

      const user = {
        ...dto,
        password: encrypted,
      };

      await this.userRepo.save(user);

      return sendResponse('User Saved Succesfully.', null, HttpStatus.CREATED);
    } catch (error) {
      return errorResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Internal Server Error',
        error instanceof Error ? error.message : String(error),
      );
    }
  }
}
