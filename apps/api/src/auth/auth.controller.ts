import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { createUserDto } from 'src/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('email/login')
  public login(@Body() loginDto: createUserDto): Promise<createUserDto> {
    console.log(loginDto);
    return this.authService.validateLogin(loginDto);
  }
}
