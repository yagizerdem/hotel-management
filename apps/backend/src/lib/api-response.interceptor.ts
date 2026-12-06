import {
  Injectable,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ApiResponse } from '@hotel-management/shared';
import { tap } from 'rxjs';

/** Sends an ApiResponse with its httpStatusCode as the HTTP status. */
@Injectable()
export class ApiResponseInterceptor implements NestInterceptor {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const response = context.switchToHttp().getResponse();
    return next.handle().pipe(
      tap((body) => {
        if (body instanceof ApiResponse && body.httpStatusCode) {
          this.adapterHost.httpAdapter.status(response, body.httpStatusCode);
        }
      }),
    );
  }
}
