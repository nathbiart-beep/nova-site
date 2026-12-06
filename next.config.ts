import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Pages are generated statically at build time for maximum speed (good for SEO).
  trailingSlash: false,
  // Le contenu (soirées, articles) est lu au moment du rendu : on l'embarque
  // dans les fonctions serveur, sinon la régénération horaire voit un agenda vide.
  outputFileTracingIncludes: {
    "/**/*": ["./content/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Short, memorable admin address: /admin opens the content editor.
      { source: "/admin", destination: "/keystatic", permanent: false },
      // Lien court pour les albums photo (Saint-V, TD) sur la page Facebook NOVA.
      { source: "/saintv", destination: "https://www.facebook.com/profile.php?id=61596629136571&sk=photos", permanent: false },
      { source: "/photos", destination: "https://www.facebook.com/profile.php?id=61596629136571&sk=photos", permanent: false },
    ];
  },
  async headers() {
    // En-têtes de sécurité (audit du 06/12/2026). Tout le site est servi depuis notre domaine :
    // la CSP n'autorise donc que 'self' (+ inline, nécessaire au rendu Next.js sans nonce).
    const securityHeaders = [
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
    ];
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-src 'none'",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      { source: "/:path*", headers: securityHeaders },
      // CSP stricte partout sauf l'éditeur Keystatic, qui parle à GitHub (API, connexion, avatars).
      { source: "/((?!keystatic|api/keystatic).*)", headers: [{ key: "Content-Security-Policy", value: csp }] },
      {
        source: "/keystatic/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
