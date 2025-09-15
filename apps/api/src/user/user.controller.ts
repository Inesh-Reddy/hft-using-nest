import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from 'src/dto/create-user.dto';
import { User } from '@repo/dbschema';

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

  @Delete('/delete')
  delete(@Param('id') id: User['id']) {
    return this.user.deleteUser(id);
  }
}
