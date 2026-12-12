// page-result vai ser a representação de um resultado paginado que a gente vai mandar do back-end

export interface PageResult<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    number: number;
    size: number;
    first: number;
    last: boolean;
}
