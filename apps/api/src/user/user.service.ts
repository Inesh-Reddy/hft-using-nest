import {
  Body,
  HttpStatus,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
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
    return this.userRepo.save(UserToCreate);
  }

  async createUser(input: createUserDto): Promise<createUserDto> {
    let password: string = 'null';
    if (input.password) {
      const salt = 10;
      console.log(`input password: ${input.password}, salt: ${salt}`);
      password = await bcrypt.hash(input.password, salt);
    }

    let email = input.email;
    if (input.email) {
      const userObject = await this.userRepo.findBy({ email });
      if (userObject) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          error: {
            email: 'emailAlreadyExists',
          },
        });
      }
      email = input.email;
    }
    const dataToInput: createUserDto = {
      username: input.username,
      email: email,
      password: password,
    };
    return this.userRepo.save(dataToInput);
  }

  async getAllUsers() {
    return this.userRepo.find();
  }
}
