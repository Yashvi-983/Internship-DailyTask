/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { Observable } from 'rxjs';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private configService: ConfigService) { }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const request = context.switchToHttp().getRequest<Request>()
    const authHeader = request.headers['authorization']
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(' No Token provided')
    }

    const token = authHeader.split(' ')[1]
    const jwtsecret = this.configService.get<string>('ACCESS_TOKEN')
    if (!jwtsecret) {
      throw new UnauthorizedException('JWT Secret Key not found.')
    }
    try {
      const decode = jwt.verify(token, jwtsecret)
      request['user'] = decode
    } catch (error) {
      throw new UnauthorizedException('Invalid Token')
    }
    return true
  }
}
