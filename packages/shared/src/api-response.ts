import HttpStatusCode from "./http-status-code.js";

export interface IApiResopnseOptions<T> {
  success: boolean;
  message: string;
  data?: T;
  httpStatusCode?: HttpStatusCode;
}

export class ApiResponse<T> {
  public success: boolean;
  public message: string;
  public data?: T;
  public httpStatusCode?: HttpStatusCode;

  constructor(options: IApiResopnseOptions<T>) {
    this.success = options.success;
    this.message = options.message;
    this.data = options.data;
    this.httpStatusCode = options.httpStatusCode;
  }

  private static success<T>(
    httpStatusCode: HttpStatusCode,
    message: string,
    data?: T,
  ): ApiResponse<T> {
    return new ApiResponse<T>({ success: true, message, data, httpStatusCode });
  }

  private static error<T>(
    httpStatusCode: HttpStatusCode,
    message: string,
    data?: T,
  ): ApiResponse<T> {
    return new ApiResponse<T>({
      success: false,
      message,
      data,
      httpStatusCode,
    });
  }

  // 2xx
  static ok<T>(data?: T, message = "OK"): ApiResponse<T> {
    return ApiResponse.success(HttpStatusCode.OK, message, data);
  }

  static created<T>(data?: T, message = "Created"): ApiResponse<T> {
    return ApiResponse.success(HttpStatusCode.CREATED, message, data);
  }

  static accepted<T>(data?: T, message = "Accepted"): ApiResponse<T> {
    return ApiResponse.success(HttpStatusCode.ACCEPTED, message, data);
  }

  static noContent(message = "No Content"): ApiResponse<undefined> {
    return ApiResponse.success<undefined>(HttpStatusCode.NO_CONTENT, message);
  }

  // 4xx
  static badRequest<T = undefined>(
    message = "Bad Request",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.BAD_REQUEST, message, data);
  }

  static unauthorized<T = undefined>(
    message = "Unauthorized",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.UNAUTHORIZED, message, data);
  }

  static forbidden<T = undefined>(
    message = "Forbidden",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.FORBIDDEN, message, data);
  }

  static notFound<T = undefined>(
    message = "Not Found",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.NOT_FOUND, message, data);
  }

  static methodNotAllowed<T = undefined>(
    message = "Method Not Allowed",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.METHOD_NOT_ALLOWED, message, data);
  }

  static conflict<T = undefined>(
    message = "Conflict",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.CONFLICT, message, data);
  }

  static unprocessableEntity<T = undefined>(
    message = "Unprocessable Entity",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(
      HttpStatusCode.UNPROCESSABLE_ENTITY,
      message,
      data,
    );
  }

  static tooManyRequests<T = undefined>(
    message = "Too Many Requests",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.TOO_MANY_REQUESTS, message, data);
  }

  // 5xx
  static internalServerError<T = undefined>(
    message = "Internal Server Error",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(
      HttpStatusCode.INTERNAL_SERVER_ERROR,
      message,
      data,
    );
  }

  static notImplemented<T = undefined>(
    message = "Not Implemented",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.NOT_IMPLEMENTED, message, data);
  }

  static badGateway<T = undefined>(
    message = "Bad Gateway",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.BAD_GATEWAY, message, data);
  }

  static serviceUnavailable<T = undefined>(
    message = "Service Unavailable",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.SERVICE_UNAVAILABLE, message, data);
  }

  static gatewayTimeout<T = undefined>(
    message = "Gateway Timeout",
    data?: T,
  ): ApiResponse<T> {
    return ApiResponse.error(HttpStatusCode.GATEWAY_TIMEOUT, message, data);
  }
}
