import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
    const isDev = mode === "development";

    return {
        worker: {
            name: "mi-roulotte-blog",
            compatibilityDate: "2026-12-01",
            compatibilityFlags: ["nodejs_compat"],
            entrypoint: "@astrojs/cloudflare/entrypoints/server",
            observability: {
                enabled: true
            },
            domains: isDev ? undefined : ["miroulotte.es"],
            env: {
                ASSETS: bindings.assets(),
                ENVIRONMENT: bindings.text(isDev ? "development" : "production"),
                API_HOST: bindings.text(
                    isDev ? "http://localhost:3010" : "https://api.miroulotte.es"
                ),
                CDN_HOST: bindings.text(
                    isDev ? "http://localhost:3000" : "https://cdn.miroulotte.es"
                ),
                HOST: bindings.text(isDev ? "http://localhost:3000" : "https://miroulotte.es"),
                STUDIO_HOST: bindings.text(
                    isDev ? "http://localhost:3020" : "https://studio.miroulotte.es"
                ),
                YOUTUBE_TOKEN: bindings.secret(),
                TURNSTILE_SITE_KEY: bindings.secret(),
                ...(isDev ? {} : { API: bindings.worker({ worker: "mi-roulotte-api" }) })
            }
        }
    };
});
