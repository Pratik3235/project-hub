/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { UserType } from '@entities/user-entities';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  MinLength,
  Matches,
  IsEnum,
} from 'class-validator';

export class CreateUserRequestDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[0-9]{10}$/, {
    message: 'Phone number must be 10 digits',
  })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6, {
    message: 'Password must be at least 6 characters',
  })
  password: string;

  @IsOptional()
  @IsString()
  designation?: string;

  @IsEnum(UserType)
  @IsNotEmpty()
  userType: UserType;
}

export class CreateUserResponseDto {}
