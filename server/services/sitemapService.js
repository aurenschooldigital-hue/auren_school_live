import NewsEvent from "../models/NewsEvent.js";
import JobOpening from "../models/JobOpening.js";

// ==========================================
// STATIC PAGES (one entry per page.tsx in client/src/app)
// New static page add pannina inga add pannunga
// ==========================================
const STATIC_PAGES = [
  "/",
  "/about-us",
  "/academics",
  "/admissions",
  "/admissions/admission-process",
  "/beyond-academics",
  "/boarding",
  "/careers",
  "/contact-us",
  "/educators",
  "/enquiry",
  "/events-news",
  "/faq",
  "/gallery",
  "/privacy-policy",
  "/students-life",
  "/terms-and-conditions",
];

// ==========================================
// HELPERS
// ==========================================
const getSiteUrl = () => {
  const url = process.env.SITE_URL;
  if (!url) {
    throw new Error("SITE_URL is not set in the server .env");
  }
  return url.replace(/\/+$/, "");
};

const escapeXml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toIso = (date) => (date ? new Date(date).toISOString() : null);

const buildUrlTag = (loc, lastmod) =>
  `  <url>\n    <loc>${escapeXml(loc)}</loc>` +
  (lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "") +
  `\n  </url>`;

// ==========================================
// IN-MEMORY CACHE (DB ah every crawler hit ku query panna vendaam)
// ==========================================
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
let cache = { xml: null, expiresAt: 0 };

// ==========================================
// BUILD SITEMAP XML
// ==========================================
export const getSitemapXml = async () => {
  if (cache.xml && Date.now() < cache.expiresAt) {
    return cache.xml;
  }

  const siteUrl = getSiteUrl();

  // Only Published news/events
  const newsEvents = await NewsEvent.find({ status: "Published" })
    .select("_id updatedAt publishedAt")
    .sort({ updatedAt: -1 })
    .lean();

  // Only Published jobs that are not past the closing date
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const jobOpenings = await JobOpening.find({
    status: "Published",
    // careers page la kaattura filter-ae (publicPortal off panna jobs vendaam)
    "publishingChannels.publicPortal": { $ne: false },
    $or: [{ closingDate: null }, { closingDate: { $gte: startOfToday } }],
  })
    .select("_id updatedAt")
    .sort({ updatedAt: -1 })
    .lean();

  const urls = [];

  // 1. Static pages
  for (const path of STATIC_PAGES) {
    urls.push(buildUrlTag(`${siteUrl}${path === "/" ? "" : path}`, null));
  }

  // 2. Dynamic: events-news/[id]
  for (const item of newsEvents) {
    urls.push(
      buildUrlTag(
        `${siteUrl}/events-news/${item._id}`,
        toIso(item.updatedAt || item.publishedAt)
      )
    );
  }

  // 3. Dynamic: careers/[id]
  for (const job of jobOpenings) {
    urls.push(
      buildUrlTag(`${siteUrl}/careers/${job._id}`, toIso(job.updatedAt))
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.join("\n") +
    `\n</urlset>`;

  cache = { xml, expiresAt: Date.now() + CACHE_TTL_MS };
  return xml;
};

// Admin la news/job create-update-delete pannumbodhu cache clear panna venumna
// ithai antha service la irundhu call pannalaam
export const clearSitemapCache = () => {
  cache = { xml: null, expiresAt: 0 };
};