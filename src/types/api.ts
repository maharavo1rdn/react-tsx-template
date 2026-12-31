export interface ProblemDetail {
    title: string;
    status: number;
    detail?: string;
    code?: string;
    errors?: Record<string, string>;
}

export interface PagedResponse<T> {
    content: T[];
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    last: boolean;
}
