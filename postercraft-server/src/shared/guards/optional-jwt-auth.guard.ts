import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    // 即使没有用户或发生错误，也允许通过
    // 如果有用户，user 会被注入到 request 中
    return user || null;
  }
}
