import { Body, Controller, Get, Post } from '@nestjs/common';
import CreateUserDTO from './dtos/create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  users() {
    return this.usersService.getAll();
  }

  @Post()
  createUser(@Body() data: CreateUserDTO) {
    return this.usersService.createUser(data);
  }
}
