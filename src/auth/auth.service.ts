import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(userData: { email: string; password: string; name?: string }) {
    const { email, password, name } = userData;

    const user = await this.prisma.user.create({
      data: { email, password, name },
    });

    return user;
  }

  async login(credentials: { email: string; password: string }) {
    const { email, password } = credentials;

    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user || user.password !== password) {
      throw new Error('Invalid email or password');
    }

    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload);

    return { access_token: token };
  }
}
