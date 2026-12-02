import { test } from "node:test";
import assert from "node:assert/strict";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { sitemapStaticPaths, sitemapXML } from "./sitemap";

test("sitemap includes only discoverable pages and excludes non-page routes", () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const index = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
  const sitemap = createRoute({ getParentRoute: () => root, path: "/sitemap.xml", staticData: { sitemap: false } });
  const router = createRouter({ routeTree: root.addChildren([index, sitemap]) });
  assert.deepEqual(sitemapStaticPaths(router), ["/"]);
});

test("sitemap has the public origin and no invented modification timestamp", () => {
  const xml = sitemapXML("https://melahel-service.lovable.app", [{ path: "/" }]);
  assert.ok(xml.includes("<loc>https://melahel-service.lovable.app/</loc>"));
  assert.equal(xml.includes("<lastmod>"), false);
});