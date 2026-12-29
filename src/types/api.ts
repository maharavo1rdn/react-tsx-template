export interface ApiError {
  field?: string;
  message: string;
}

export interface ApiResponse<TData> {
  success: boolean;
  code: number;
  message: string;
  data: TData;
  errors: ApiError[] | null;
}

export interface PagedResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}
