import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  UseGuards,
  Req,
  Get,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UsersService } from './users.service';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard) // 🔒 aplica autenticação + roles em todo o controller
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ✅ apenas ADMIN pode listar todos os usuários
  @Roles('ADMIN')
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  // ✅ upload de imagem — disponível para qualquer usuário logado
  @Roles('USER', 'ADMIN')
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/profile',
        filename: (req, file, callback) => {
          const uniqueName = `${Date.now()}${extname(file.originalname)}`;
          callback(null, uniqueName);
        },
      }),
    }),
  )
  async uploadFile(
    @UploadedFile() file: any,
    @Req() req: Request & { user: { userId: number } },
  ) {
    const userId = req.user.userId;
    const filePath = `/uploads/profile/${file.filename}`;

    await this.usersService.update(userId, { profileImage: filePath });
    return { message: 'Imagem de perfil atualizada ✅', path: filePath };
  }
}
