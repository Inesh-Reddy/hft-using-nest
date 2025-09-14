import {
  HttpStatus,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { createUserDto } from 'src/dto/create-user.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcryptjs';
import * as crytpo from 'crypto';
import { randomStringGenerator } from '@nestjs/common/utils/random-string-generator.util';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@repo/dbschema';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async validateLogin(loginDto: createUserDto): Promise<createUserDto> {
    console.log(`Entered validate Login`);
    const email = loginDto.email;
    const user = await this.userRepo.findOneBy({ email });
    if (!user) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        error: {
          emial: 'Not found',
        },
      });
    }

    if (!user.password) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          password: 'incorrectpassword',
        },
      });
    }

    const isValidPassword = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isValidPassword) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          password: 'incorrect Password',
        },
      });
    }

    const hash = crytpo
      .createHash('sha512')
      .update(randomStringGenerator())
      .digest('hex');
    console.log(hash);

    const result: createUserDto = {
      username: user.username,
      email: user.email,
      password: hash,
    };
    return result;
  }
}
