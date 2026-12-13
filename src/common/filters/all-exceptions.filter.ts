import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { STATUS_CODES } from 'http';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error.';
    let errors: unknown;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body = exception.getResponse();
      if (typeof body === 'string') {
        message = body;
      } else {
        const b = body as Record<string, unknown>;
        message = Array.isArray(b.message)
          ? b.message.join(', ')
          : ((b.message as string) ?? message);
        errors = b.errors;
      }
    } else {
      // An unexpected bug: log the details, but never send them to the client.
      this.logger.error(exception);
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      error: STATUS_CODES[status] ?? 'Error',
      message,
      ...(errors ? { errors } : {}),
    });
  }
}