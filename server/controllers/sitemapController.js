import * as sitemapService from "../services/sitemapService.js";

// ==========================================
// GET SITEMAP XML
// ==========================================
export const getSitemapController = async (req, res) => {
  try {
    const xml = await sitemapService.getSitemapXml();

    res.set({
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    });

    return res.status(200).send(xml);
  } catch (error) {
    console.error("Get Sitemap Error:", error);

    return res.status(500).type("text/plain").send("Failed to generate sitemap");
  }
};