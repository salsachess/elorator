import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { LoggedInUserId } from '../users/decorator/loggedInUserId.decorator';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { Public } from './jwt-auth.guard';
import { LocalAuthGuard } from './local-auth.guard';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('auth/register')
  async register(@Body() authDto: AuthDto) {
    const user = await this.authService.register(authDto);

    return this.authService.login(user);
  }

  @UseGuards(LocalAuthGuard)
  @Public()
  @Post('auth/login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  @Get('auth/user')
  getProfile(@LoggedInUserId() loggedInUserId: number) {
    return this.authService.getUserInfoByUserId(loggedInUserId);
  }
}
