/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
export interface ApiResponse<T> {
  data: T | [];
  statusCode: number;
  message: string;
  errors: string | undefined;
}

export class ResponseError {
  message: string;
  code?: number;
  name?: string;
  payload?: Record<string, unknown>;
}

export class PaginationMeta {
  page: number;
  limit: number;
  totalCount: number;
}

export class ListResponsePagination extends PaginationMeta {}
export class GenericResponse<T = any> {
  statusCode: number;
  message: string;
  data: T;
  meta?: PaginationMeta;
  errors?: string;

  constructor(partial?: Partial<GenericResponse<T>>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}

export const ApiGenericResponse = <T>(
  dataType: new (...args: any[]) => T,
  options?: { isArray?: boolean },
) => {
  class Response {
    statusCode: number;
    message: string;
    data: T | T[];
  }

  Object.defineProperty(Response, 'name', {
    value: `GenericResponseOf${dataType.name}`,
  });

  return Response;
};

export const ApiGenericPaginatedResponse = <T>(
  dataType: new (...args: any[]) => T,
) => {
  class Response {
    statusCode: number;
    message: string;
    data: T[];
    meta: PaginationMeta;
  }

  Object.defineProperty(Response, 'name', {
    value: `GenericArrayResponseOf${dataType.name}`,
  });

  return Response;
};

export const sendResponse = <T>(
  message: string,
  data?: T | [] | Record<string, unknown>,
  statusCode = 200,
  meta?: PaginationMeta,
): GenericResponse<T> => {
  const response: GenericResponse<T> = {
    statusCode,
    message,
    data: (data ?? []) as T,
  };

  // only include meta if its provided =>
  if (meta) {
    response.meta = meta;
  }
  return response;
};

export const errorResponse = <T = any>(
  code: number,
  message: string,
  errorMessage?: string,
): GenericResponse<T> => {
  return {
    data: [] as any,
    statusCode: code,
    message: message,
    errors: errorMessage ?? '',
  };
};

export const successResponse = <T>(
  message: string,
  data?: T | [] | Record<string, unknown>,
  meta?: PaginationMeta,
): GenericResponse<T> => {
  return sendResponse(message, data, 200, meta);
};

export const createdResponse = <T>(
  message: string,
  data?: T,
): GenericResponse<T> => {
  return sendResponse(message, data, 201);
};

export type ExtractDataType<T> = T extends GenericResponse<infer U> ? U : never;
export type PaginatedResponse<T> = GenericResponse<T[]> & {
  meta: PaginationMeta;
};
