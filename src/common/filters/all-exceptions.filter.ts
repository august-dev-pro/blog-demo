import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let errorDetails: any = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null) {
        const resObj = res as any;
        message = resObj.message || resObj.error || 'HttpException';
        errorDetails = resObj;
      }
    } else if (
      typeof exception === 'object' &&
      exception &&
      exception.constructor &&
      (
        exception.constructor.name === 'PrismaClientKnownRequestError' ||
        exception.constructor.name === 'PrismaClientValidationError'
      )
    ) {
      status = HttpStatus.BAD_REQUEST;
      message = (exception as any).message || 'Prisma error';
      errorDetails = exception;
    } else if (exception instanceof Error) {
      message = exception.message;
      errorDetails = {
        name: exception.name,
        stack: exception.stack,
      };
    } else {
      message = 'Une erreur inattendue est survenue';
      errorDetails = exception;
    }

    this.logger.error(
      `Exception on ${request.method} ${request.url}`,
      JSON.stringify({ message, status, errorDetails, exception }),
    );

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      error: errorDetails,
    });
  }
}