import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { AuthDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async getUserInfoByUserId(userId: number): Promise<User> {
    return await this.usersService.findOne(userId);
  }

  async validateUser(
    email: string,
    pass: string,
  ): Promise<Partial<User> | null> {
    const userPassword: string = await this.usersService.getPasswordByEmail(
      email,
    );

    if (!userPassword) {
      return null;
    }

    const passwordIsCorrect = await this.comparePassword(pass, userPassword);
    if (userPassword && passwordIsCorrect) {
      return await this.usersService.findByEmail(email);
    }

    return null;
  }

  async login(user: Partial<User>) {
    const payload = { sub: user.id };

    return {
      user,
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(authDto: AuthDto) {
    const { email, password } = authDto;

    const foundUser = await this.usersService.findByEmail(email);
    if (foundUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await this.hashPassword(password);
    const user = await this.usersService.create(email, hashedPassword);

    const userForResponse: Partial<User> = { ...user };
    delete userForResponse.password;

    return userForResponse;
  }

  async hashPassword(password: string): Promise<string> {
    const saltOrRounds = 10;
    const hash = await bcrypt.hash(password, saltOrRounds);

    return hash;
  }

  async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}
