import { getPublicEnv, listStages, listTrips } from "@utils/api";
import type { APIRoute } from "astro";

const escapeXml = (value: string): string =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");

export const GET: APIRoute = async () => {
    const { host } = getPublicEnv();
    const trips = await listTrips();
    const stageLists = await Promise.all(trips.map((trip) => listStages(trip.slug)));

    const posts = [
        ...trips.map((trip) => ({
            loc: trip.url || `${host}/${trip.slug}`,
            lastmod: trip.publishedAt ?? trip.date,
            priority: "0.8"
        })),
        ...stageLists.flat().map((stage) => ({
            loc: stage.url,
            lastmod: stage.publishedAt ?? stage.date,
            priority: "0.6"
        }))
    ];

    const staticPages = `
        <url>
            <loc>${escapeXml(`${host}/`)}</loc>
            <changefreq>monthly</changefreq>
            <priority>1.0</priority>
        </url>`;
    const dynamicPages = posts
        .map(
            ({ loc, lastmod, priority }) => `
        <url>
            <loc>${escapeXml(loc)}</loc>
            <lastmod>${escapeXml(new Date(lastmod).toISOString())}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>${priority}</priority>
        </url>`
        )
        .join("");

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            ${staticPages}
            ${dynamicPages}
        </urlset>`.trim(),
        {
            headers: {
                "Content-Type": "application/xml",
                "Cache-Control": "public, max-age=3600"
            }
        }
    );
};
