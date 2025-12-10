import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const path = request.url;
    
    // Skip transformation for health check endpoint
    if (path === '/api/healthz' || path === '/healthz') {
      return next.handle();
    }
    
    return next.handle().pipe(
      map((data) => {
        // Skip transformation if data is already a transformed response
        if (data && typeof data === 'object' && 'statusCode' in data && 'timestamp' in data) {
          return data;
        }
        
        return {
          statusCode: context.switchToHttp().getResponse().statusCode,
          message: 'Success',
          data,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}

