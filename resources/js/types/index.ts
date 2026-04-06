export interface User {
    id: number;
    name: string;
    email: string;
    role: "contributor" | "moderator" | "admin";
    created_at: string;
    updated_at: string;
}

export interface Word {
    id: number;
    wolof: string;
    french: string;
    english: string;
    status: "pending" | "approved" | "rejected";
    theme_id: number | null;
    user_id: number;
    slug: string | null;
    created_at: string;
    updated_at: string;
    theme?: Theme;
    user?: User;
    examples?: Example[];
    images?: WordImage[];
}

export interface Example {
    id: number;
    word_id: number;
    sentence_wolof: string;
    sentence_french: string;
    sentence_english: string;
    language: "wolof" | "french" | "english";
    is_approved: boolean;
    user_id: number;
    created_at: string;
    updated_at: string;
    word?: Word;
    user?: User;
}

export interface Theme {
    id: number;
    name_wolof: string;
    name_french: string;
    name_english: string;
    slug: string;
    description: string | null;
    created_at: string;
    updated_at: string;
    words_count?: number;
}

export interface WordImage {
    id: number;
    word_id: number;
    image_path: string;
    alt_text: string | null;
    created_at: string;
    updated_at: string;
}

export interface WordReport {
    id: number;
    word_id: number;
    user_id: number;
    reason: string;
    description: string | null;
    status: "pending" | "reviewed" | "dismissed";
    admin_notes: string | null;
    reviewed_by: number | null;
    reviewed_at: string | null;
    created_at: string;
    updated_at: string;
    word?: Word;
    user?: User;
    reviewer?: User;
}

export interface PaginatedData<T> {
    data: T[];
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        path: string;
        per_page: number;
        to: number | null;
        total: number;
    };
}

export interface PageProps {
    auth: {
        user: User | null;
    };
    flash: {
        success: string | null;
        error: string | null;
    };
    [key: string]: unknown;
}
