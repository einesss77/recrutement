import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  serverExternalPackages: ['@andresaya/edge-tts'],
  outputFileTracingIncludes: {
    '/admin/organisation/presentation/export': ['./docs/organisation/BM-synthese-90-jours.pdf', './docs/organisation/BM-synthese-90-jours.html'],
    '/studio-social/[[...path]]': ['./studio-social/assets/**/*'],
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/studio-social/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/gestion-realisations/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/consulting/:path*.html", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/realisations/:path*", destination: "/solutions-sur-mesure", permanent: false },
      { source: "/en/realisations/:path*", destination: "/en/solutions-sur-mesure", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/assets/:path*", destination: "/consulting/assets/:path*" },
        { source: "/api/content.php", destination: `${process.env.BM_CMS_ORIGIN || "http://127.0.0.1:4348"}/api/content.php` },
        { source: "/gestion-realisations", destination: "/consulting/gestion-realisations/index.html" },
        { source: "/", destination: "/consulting/index.html" },
        { source: "/en", destination: "/consulting/en/index.html" },
        ...[
          "profils-et-squads", "solutions-sur-mesure",
          "blog", "blog/premiere-semaine-developpeur", "blog/suivi-mission",
          "blog/tester-import-data", "blog/evaluer-assistant-ia",
          "services/application-mobile", "services/application-web-saas",
          "services/logiciel-metier", "services/intelligence-artificielle",
          "a-propos", "notre-methode", "contact", "mentions-legales", "confidentialite", "cookies",
        ].flatMap((route) => [
          { source: `/${route}`, destination: `/consulting/${route}/index.html` },
          { source: `/en/${route}`, destination: `/consulting/en/${route}/index.html` },
        ]),
        { source: "/robots.txt", destination: "/consulting/robots.txt" },
        { source: "/sitemap.xml", destination: "/consulting/sitemap.xml" },
        { source: "/sitemap-pages.xml", destination: "/consulting/sitemap-pages.xml" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
