import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  async sendVerificationEmail(email: string, token: string) {
    const verifyUrl = `${process.env.FRONTEND_URL}/verify?token=${token}`;

    await this.transporter.sendMail({
      from: `"Arborea" <${process.env.MAIL_USER}>`,
      to: email,
      subject: 'Verifique seu e-mail 🌱',
      html: `
        <h2>Confirme seu e-mail</h2>
        <p>Clique no link abaixo para ativar sua conta:</p>
        <a href="${verifyUrl}" target="_blank">Verificar agora</a>
      `,
    });
  }
}
