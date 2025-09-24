import { Controller, Get } from '@nestjs/common';
import { Public } from './auth/jwt-auth.guard';

@Controller()
export class AppController {
  @Get('test')
  @Public()
  getTest(): string {
    return 'ok';
  }
}
