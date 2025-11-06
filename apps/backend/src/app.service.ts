import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return 'API Arborea-v2 online 🚀';
  }
}
