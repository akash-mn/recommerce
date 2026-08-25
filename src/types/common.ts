export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type SortOption = "relevance" | "price-asc" | "price-desc" | "newest";

export interface DeviceFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  query?: string;
  sort?: SortOption;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: string;
}
