import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  code: number;
  message: string;
  data: T;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  Response<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // 如果数据已经包含了 code 字段，说明可能已经被处理过或者是一个特殊返回，直接返回
        if (data && typeof data === 'object' && 'code' in data) {
          return data;
        }

        // 统一包裹
        return {
          code: 0,
          message: 'success',
          data: data,
        };
      }),
    );
  }
}
