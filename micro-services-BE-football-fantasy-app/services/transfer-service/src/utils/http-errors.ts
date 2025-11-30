export class HttpError extends Error {
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}
export class UnauthorizedError extends HttpError {
  constructor(message = "Unauthorized") { super(401, message, "unauthorized"); }
}
export class BadRequestError extends HttpError {
  constructor(message = "Bad Request") { super(400, message, "bad_request"); }
}
export class NotFoundError extends HttpError {
  constructor(message = "Not Found") { super(404, message, "not_found"); }
}
export class ConflictError extends HttpError {
  constructor(message = "Conflict") { super(409, message, "conflict"); }
}
export function isHttpError(err: unknown): err is HttpError {
  return err instanceof HttpError || (typeof err === "object" && !!err && "status" in err);
}
