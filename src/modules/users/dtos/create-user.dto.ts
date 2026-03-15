import { ApiProperty } from '@nestjs/swagger';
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

export default class CreateUserDTO {
  @IsString()
  @MinLength(2)
  @MaxLength(20)
  @ApiProperty()
  @Validate(UsernameOrEmailConstraint)
  firstName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  @ApiProperty()
  lastName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  @ValidateIf((o) => !o.email)
  @ApiProperty()
  userName: string;

  @IsEmail()
  @MaxLength(50)
  @ValidateIf((o) => !o.userName)
  @ApiProperty()
  email: string;
}
