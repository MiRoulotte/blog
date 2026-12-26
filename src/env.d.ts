declare global {
    interface Bindings extends Cloudflare.Env {
        API?: Fetcher;
        YOUTUBE_TOKEN?: string;
        TURNSTILE_SITE_KEY?: string;
    }
}

export {};
