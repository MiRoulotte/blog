import { env } from "cloudflare:workers";

export interface MediaSummary {
    id: string;
    url: string;
    type: "image" | "video" | "audio" | "document";
    mimeType: string;
    width: number | null;
    height: number | null;
    placeholder: string | null;
    alt: string | null;
}

export interface CommentItem {
    id: string;
    tripId: string;
    stageId: string | null;
    parentId: string | null;
    authorName: string;
    content: string;
    url: string;
    replies: CommentItem[];
    createdAt: string;
    updatedAt: string | null;
}

export interface StagePreview {
    id: string;
    tripId: string;
    slug: string;
    name: string;
    title: string;
    description: string | null;
    cover: MediaSummary | null;
    date: string;
    publishedAt: string | null;
    url: string;
}

export interface TripPreview {
    id: string;
    slug: string;
    name: string;
    title: string;
    description: string | null;
    cover: MediaSummary | null;
    videoUrl: string | null;
    date: string;
    publishedAt: string | null;
    url: string;
}

export interface TripDetail extends TripPreview {
    content: unknown[];
    keywords: string[] | null;
    allowComments: boolean;
    stages: StagePreview[];
    comments: CommentItem[];
    createdAt: string;
    updatedAt: string | null;
}

export interface StageDetail extends StagePreview {
    content: unknown[];
    keywords: string[] | null;
    allowComments: boolean;
    comments: CommentItem[];
    createdAt: string;
    updatedAt: string | null;
}

interface PaginatedResponse<T> {
    items: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

const getRuntimeEnv = () => env as unknown as Bindings;

export const getPublicEnv = () => {
    const runtime = getRuntimeEnv();

    return {
        environment: runtime.ENVIRONMENT ?? "production",
        host: runtime.HOST ?? "https://miroulotte.es",
        apiHost: runtime.API_HOST ?? "https://api.miroulotte.es",
        cdnHost: runtime.CDN_HOST ?? "https://cdn.miroulotte.es",
        studioHost: runtime.STUDIO_HOST ?? "https://studio.miroulotte.es",
        youtubeToken: runtime.YOUTUBE_TOKEN,
        turnstileSiteKey: runtime.TURNSTILE_SITE_KEY
    };
};

export const apiFetch = async (path: string, init?: RequestInit): Promise<Response> => {
    const runtime = getRuntimeEnv();
    const apiHost = runtime.API_HOST ?? "https://api.miroulotte.es";
    const url = new URL(path, apiHost);

    if (runtime.API) {
        return await runtime.API.fetch(url.toString(), init);
    }

    return await fetch(url.toString(), init);
};

export const listTrips = async (): Promise<TripPreview[]> => {
    try {
        const trips: TripPreview[] = [];
        let page = 1;
        let totalPages = 1;

        while (page <= totalPages) {
            const res = await apiFetch(`/trips?page=${page}&limit=100`);

            if (!res.ok) {
                console.error(`Failed to list trips: HTTP ${res.status}`);
                return trips;
            }

            const data = (await res.json()) as PaginatedResponse<TripPreview>;

            trips.push(...data.items);
            totalPages = data.totalPages;
            page += 1;
        }

        return trips;
    } catch (err) {
        console.error("Failed to fetch trips from API:", err);
        return [];
    }
};

export const getTrip = async (idOrSlug: string): Promise<TripDetail | null> => {
    const res = await apiFetch(`/trips/${encodeURIComponent(idOrSlug)}`);

    if (res.status === 404) return null;

    if (!res.ok) {
        throw new Error(`Failed to fetch trip '${idOrSlug}': HTTP ${res.status}`);
    }

    return (await res.json()) as TripDetail;
};

export const getStage = async (
    tripIdOrSlug: string,
    stageIdOrSlug: string
): Promise<StageDetail | null> => {
    const res = await apiFetch(
        `/trips/${encodeURIComponent(tripIdOrSlug)}/stages/${encodeURIComponent(stageIdOrSlug)}`
    );

    if (res.status === 404) return null;

    if (!res.ok) {
        throw new Error(
            `Failed to fetch stage '${tripIdOrSlug}/${stageIdOrSlug}': HTTP ${res.status}`
        );
    }

    return (await res.json()) as StageDetail;
};

export const listStages = async (tripIdOrSlug: string): Promise<StagePreview[]> => {
    try {
        const stages: StagePreview[] = [];
        let page = 1;
        let totalPages = 1;

        while (page <= totalPages) {
            const res = await apiFetch(
                `/trips/${encodeURIComponent(tripIdOrSlug)}/stages?page=${page}&limit=100`
            );

            if (!res.ok) {
                console.error(`Failed to list stages for '${tripIdOrSlug}': HTTP ${res.status}`);
                return stages;
            }

            const data = (await res.json()) as PaginatedResponse<StagePreview>;

            stages.push(...data.items);
            totalPages = data.totalPages;
            page += 1;
        }

        return stages;
    } catch (err) {
        console.error(`Failed to fetch stages for '${tripIdOrSlug}':`, err);
        return [];
    }
};

export const unsubscribeNotifications = async (
    token: string
): Promise<{ ok: boolean; status: number }> => {
    const res = await apiFetch("/comments/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token })
    });

    return { ok: res.ok, status: res.status };
};

export const toRelativePath = (urlOrPath: string): string => {
    try {
        if (urlOrPath.startsWith("/")) return urlOrPath;
        return new URL(urlOrPath).pathname;
    } catch {
        return urlOrPath;
    }
};
