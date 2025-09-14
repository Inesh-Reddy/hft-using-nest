import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from 'src/dto/create-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly user: UserService) {}

  @Get('/')
  getAllUsers() {
    const data = this.user.getAllUsers();
    return data;
  }

  @Post('/create')
  createUser(@Body() input: createUserDto) {
    console.log(input);
    return this.user.createNewUser(input);
  }

  @Post('/login')
  userLogin(@Body() input: createUserDto) {
    console.log(input);
    const data = this.user.createUser(input);
    console.log(data);
    return data;
  }
}
