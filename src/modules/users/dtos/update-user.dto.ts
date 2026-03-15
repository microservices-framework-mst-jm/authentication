import { PartialType } from '@nestjs/mapped-types';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  ValidateIf,
  Validate,
} from 'class-validator';
import { UsernameOrEmailConstraint } from '../validators/username-or-email.validator';
import CreateUserDTO from './create-user.dto';

export default class UpdateUserDTO extends PartialType(CreateUserDTO) {
  @IsString()
  @MinLength(2)
  @MaxLength(20)
  @Validate(UsernameOrEmailConstraint)
  readonly firstName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  readonly lastName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  @ValidateIf((o) => !o.email)
  readonly userName: string;

  @IsEmail()
  @MaxLength(50)
  @ValidateIf((o) => !o.userName)
  readonly email: string;
}
