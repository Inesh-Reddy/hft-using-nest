import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@repo/dbschema';
import { Repository } from 'typeorm';
import { createUserDto } from '../dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async createNewUser(@Body() input: createUserDto): Promise<createUserDto> {
    const salt = 10;
    const hashedPassword = await bcrypt.hash(input.password, salt);
    const UserToCreate: createUserDto = {
      email: input.email,
      password: hashedPassword,
      username: input.username,
    };
    return await this.userRepo.save(UserToCreate);
  }

  async deleteUser(id: User['id']) {
    return await this.userRepo.delete(id as string);
  }

  async getAllUsers() {
    return await this.userRepo.find();
  }
}
