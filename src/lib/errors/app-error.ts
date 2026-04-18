export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly exposeMessage: boolean;

  constructor(message: string, statusCode = 500, code = "APP_ERROR", exposeMessage = true) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.exposeMessage = exposeMessage;
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Não autenticado") {
    super(message, 401, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Sem permissão para acessar este recurso") {
    super(message, 403, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class ValidationError extends AppError {
  constructor(message = "Dados inválidos") {
    super(message, 400, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}

export class RateLimitError extends AppError {
  constructor(message = "Muitas tentativas. Tente novamente em instantes.") {
    super(message, 429, "RATE_LIMITED");
    this.name = "RateLimitError";
  }
}
