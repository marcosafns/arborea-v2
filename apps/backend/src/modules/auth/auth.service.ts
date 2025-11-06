import { Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { MailService } from './mail.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Usuário não encontrado');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Senha incorreta');

    return user;
  }

  async login(data: LoginDto) {
    const user = await this.validateUser(data.email, data.password);

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d',
    });

    // 🔒 salva hash do refresh token no banco
    const hashedRefresh = await bcrypt.hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: hashedRefresh },
    });

    return {
      message: 'Login realizado com sucesso',
      access_token: accessToken,
      refresh_token: refreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
      },
    };
  }

  async refreshTokens(userId: number, token: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.refreshToken) throw new ForbiddenException('Acesso negado');

    const tokenValid = await bcrypt.compare(token, user.refreshToken);
    if (!tokenValid) throw new ForbiddenException('Token inválido');

    const payload = { sub: user.id, email: user.email };
    const newAccessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const newRefreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    const hashedNewRefresh = await bcrypt.hash(newRefreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: hashedNewRefresh },
    });

    return {
      access_token: newAccessToken,
      refresh_token: newRefreshToken,
    };
  }

  async logout(userId: number) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });
    return { message: 'Logout realizado com sucesso' };
  }

  
    async generateEmailVerificationToken(userId: number) {
      const token = this.jwtService.sign({ sub: userId }, { expiresIn: '30m' });
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (!user) throw new Error('Usuário não encontrado');

      await this.mailService.sendVerificationEmail(user.email, token);
      return { message: 'E-mail de verificação enviado com sucesso' };
    }

  // 👇 novo método: confirma o token e marca o usuário como verificado
  async verifyEmail(token: string) {
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      await this.prisma.user.update({
        where: { id: payload.sub },
        data: { verified: true },
      });

      return { message: 'E-mail verificado com sucesso ✅' };
    } catch (error) {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }

  async sendPasswordResetEmail(email: string) {
  const user = await this.prisma.user.findUnique({ where: { email } });
  if (!user) throw new UnauthorizedException('Usuário não encontrado');

  const token = this.jwtService.sign({ sub: user.id }, { expiresIn: '30m' });
  // Aqui você pode enviar o token por e-mail (igual o verify-email)
  return { message: 'E-mail de recuperação enviado', token };
}

async resetPassword(token: string, newPassword: string) {
  try {
    const payload = this.jwtService.verify(token);
    const hashed = await bcrypt.hash(newPassword, 10);

    await this.prisma.user.update({
      where: { id: payload.sub },
      data: { password: hashed },
    });

    return { message: 'Senha alterada com sucesso ✅' };
  } catch (error) {
    throw new UnauthorizedException('Token inválido ou expirado');
  }
}



}

