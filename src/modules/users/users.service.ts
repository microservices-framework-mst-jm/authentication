import { Injectable } from '@nestjs/common';
import CreateUserDTO from './dtos/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import User from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  //should add pagination
  async getAll() {
    return this.usersRepo.find();
  }

  async createUser(data: CreateUserDTO) {
    return await this.usersRepo.save(data);
  }
}
