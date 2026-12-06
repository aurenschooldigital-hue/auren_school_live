import express from "express";

import * as sitemapController from "../controllers/sitemapController.js";

const router = express.Router();

// Public route (no auth). Final URL: GET /api/auren/sitemap.xml
router.get("/sitemap.xml", sitemapController.getSitemapController);

export default router;