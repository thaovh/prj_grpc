import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { PinoLogger } from 'nestjs-pino';
import { firstValueFrom } from 'rxjs';

interface UsersGrpcService {
  findAll(data: any): any;
  findById(data: { id: string }): any;
  findByUsername(data: { name: string }): any;
  findByEmail(data: { name: string }): any;
  findByAcsId(data: { id: string }): any;
  findByIdWithProfile(data: { id: string }): any;
  count(data: any): any;
  create(data: any): any;
  update(data: any): any;
  updateProfile(data: any): any;
  destroy(data: { id: string }): any;
}

@Injectable()
export class UsersService implements OnModuleInit {
  private usersGrpcService: UsersGrpcService;

  constructor(
    @Inject('USERS_PACKAGE') private readonly client: ClientGrpc,
    private readonly configService: ConfigService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(UsersService.name);
  }

  onModuleInit() {
    this.usersGrpcService = this.client.getService<UsersGrpcService>('UsersService');
  }

  async findAll(query?: any) {
    this.logger.info('UsersService#findAll.call', query);
    const result = await firstValueFrom(this.usersGrpcService.findAll(query || {})) as any;
    this.logger.info('UsersService#findAll.result', result);
    return result.data || [];
  }

  async findById(id: string) {
    this.logger.info('UsersService#findById.call', { id });
    const result = await firstValueFrom(this.usersGrpcService.findById({ id })) as any;
    this.logger.info('UsersService#findById.result', result);
    return result;
  }

  async findByUsername(username: string) {
    this.logger.info('UsersService#findByUsername.call', { username });
    const result = await firstValueFrom(this.usersGrpcService.findByUsername({ name: username })) as any;
    this.logger.info('UsersService#findByUsername.result', result);
    return result;
  }

  async findByEmail(email: string) {
    this.logger.info('UsersService#findByEmail.call', { email });
    const result = await firstValueFrom(this.usersGrpcService.findByEmail({ name: email })) as any;
    this.logger.info('UsersService#findByEmail.result', result);
    return result;
  }

  async findByAcsId(acsId: number) {
    this.logger.info('UsersService#findByAcsId.call', { acsId });
    const result = await firstValueFrom(this.usersGrpcService.findByAcsId({ id: acsId.toString() })) as any;
    this.logger.info('UsersService#findByAcsId.result', result);
    return result;
  }

  async findByIdWithProfile(id: string) {
    this.logger.info('UsersService#findByIdWithProfile.call', { id });
    const result = await firstValueFrom(this.usersGrpcService.findByIdWithProfile({ id })) as any;
    this.logger.info('UsersService#findByIdWithProfile.result', result);
    return result;
  }

  async count(query?: any) {
    this.logger.info('UsersService#count.call', query);
    const result = await firstValueFrom(this.usersGrpcService.count(query || {})) as any;
    this.logger.info('UsersService#count.result', result);
    return result.count || 0;
  }

  async create(data: any) {
    this.logger.info('UsersService#create.call', { username: data.username });
    const result = await firstValueFrom(this.usersGrpcService.create(data)) as any;
    this.logger.info('UsersService#create.result', result);
    return result;
  }

  async update(id: string, data: any) {
    this.logger.info('UsersService#update.call', { id, data });
    const result = await firstValueFrom(this.usersGrpcService.update({ id, ...data })) as any;
    this.logger.info('UsersService#update.result', result);
    return result;
  }

  async updateProfile(userId: string, data: any) {
    this.logger.info('UsersService#updateProfile.call', { userId, data });
    const result = await firstValueFrom(this.usersGrpcService.updateProfile({ userId, ...data })) as any;
    this.logger.info('UsersService#updateProfile.result', result);
    return result;
  }

  async delete(id: string) {
    this.logger.info('UsersService#delete.call', { id });
    const result = await firstValueFrom(this.usersGrpcService.destroy({ id })) as any;
    this.logger.info('UsersService#delete.result', result);
    return result;
  }
}

