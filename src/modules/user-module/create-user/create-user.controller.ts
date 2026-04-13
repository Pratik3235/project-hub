/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { CreateUserService } from './create-user.service';
import { CreateUserRequestDto, CreateUserResponseDto } from '@assets/dto';
import { errorResponse, GenericResponse } from '@common/http';

@Controller('user')
export class CreateUserController {
  constructor(private readonly createUserService: CreateUserService) {}

  @Post('create-user')
  async createUser(
    @Body() dto: CreateUserRequestDto,
  ): Promise<GenericResponse<CreateUserResponseDto | null>> {
    try {
      return await this.createUserService.createUser(dto);
    } catch (error: any) {
      return errorResponse(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Internal Server Error',
        error instanceof Error ? error.message : String(error),
      );
    }
  }
}
