export class HttpError extends Error {
  constructor(public status: number, message: string, public code?: string) { super(message); }
}
export class BadRequestError extends HttpError { constructor(m='bad_request'){ super(400,m,'bad_request'); } }
export class UnauthorizedError extends HttpError { constructor(m='unauthorized'){ super(401,m,'unauthorized'); } }
export class NotFoundError extends HttpError { constructor(m='not_found'){ super(404,m,'not_found'); } }
export class ConflictError extends HttpError { constructor(m='conflict'){ super(409,m,'conflict'); } }

export function isHttpError(e: unknown): e is HttpError {
  return e instanceof HttpError || (typeof e === 'object' && !!e && 'status' in e);
}
