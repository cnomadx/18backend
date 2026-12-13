import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((result) => {
        // A controller can return { message, data, meta } to set its own message.
        const isEnvelope =
          result !== null &&
          typeof result === 'object' &&
          'message' in result &&
          'data' in result;

        return {
          success: true,
          message: isEnvelope ? result.message : 'Request successful.',
          data: isEnvelope ? result.data : result,
          ...(isEnvelope && result.meta ? { meta: result.meta } : {}),
        };
      }),
    );
  }
}