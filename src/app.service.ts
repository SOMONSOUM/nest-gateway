import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppService {
  constructor(
    @Inject('USER_SERVICE') private readonly appClient: ClientProxy,
  ) {}

  async getHello() {
    return await firstValueFrom(this.appClient.send('app.getHello', {}));
  }
}
