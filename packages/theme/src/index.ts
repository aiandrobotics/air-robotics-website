export interface AirNavItem {
  label: string;
  href: string;
}

export const AIR_BRAND = {
  name: 'AIR Robotics',
  fullName: 'AIR Robotics',
  legalName: 'AIR Systems LLC',
  domain: 'https://air-robotics.ai',
  contactEmail: 'contact@air-robotics.ai',
  githubOrgUrl: 'https://github.com/aiandrobotics',
  mobileApp: {
    pageHref: '/app/',
    iosUrl: 'https://apps.apple.com/app/air-robotics',
    androidUrl: 'https://play.google.com/store/apps/details?id=ai.airrobotics.app',
  },
  tagline: 'AI & Robotics, Built in the Open',
} as const;

export const AIR_NAV_ITEMS: readonly AirNavItem[] = [
  { label: 'Fabrica', href: '/fabrica/' },
  { label: 'Store', href: '/store/' },
] as const;

export const AIR_FOOTER_ITEMS: readonly AirNavItem[] = [
  { label: 'Fabrica', href: '/fabrica/' },
  { label: 'App', href: '/app/' },
  { label: 'Store', href: '/store/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export interface AirStarlightOptions {
  title: string;
  description?: string;
  githubUrl?: string;
  customCss?: string[];
  sidebar?: unknown[];
  gaMeasurementId?: string;
  adsenseClientId?: string;
}

export function createAirAdSenseHead(clientId?: string) {
  const id = clientId?.trim();
  if (!id) return [];

  return [
    {
      tag: 'script' as const,
      attrs: {
        async: true,
        src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(id)}`,
        crossorigin: 'anonymous' as const,
      },
    },
  ];
}

export function createAirAnalyticsHead(tagId?: string) {
  const id = tagId?.trim();
  if (!id) return [];

  const isGtm = id.startsWith('GTM-');
  const scriptSrc = isGtm
    ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`
    : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  const configLine = isGtm ? '' : `\ngtag('config', ${JSON.stringify(id)});`;

  return [
    {
      tag: 'script' as const,
      attrs: {
        async: true,
        src: scriptSrc,
      },
    },
    {
      tag: 'script' as const,
      content: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());${configLine}`,
    },
  ];
}

export function createAirStarlightConfig(options: AirStarlightOptions) {
  const {
    title,
    description = 'Unified documentation hub for Air Robotics open-source robots.',
    githubUrl = AIR_BRAND.githubOrgUrl,
    customCss = [],
    sidebar = [],
    gaMeasurementId,
    adsenseClientId,
  } = options;

  return {
    title,
    description,
    favicon: '/favicon-32x32.png',
    logo: {
      src: '@air-robotics/docs-theme/logo.webp',
      alt: `${AIR_BRAND.fullName} logo`,
    },
    social: [
      {
        icon: 'github' as const,
        label: 'GitHub',
        href: githubUrl,
      },
    ],
    components: {
      Header: '@air-robotics/docs-theme/AirStarlightHeader.astro',
      ThemeProvider: '@air-robotics/docs-theme/AirThemeProvider.astro',
      MobileMenuToggle: '@air-robotics/docs-theme/AirStarlightMobileMenuToggle.astro',
      MobileMenuFooter: '@air-robotics/docs-theme/AirStarlightMobileFooter.astro',
    },
    customCss: ['@air-robotics/docs-theme/starlight.css', ...customCss],
    head: [...createAirAnalyticsHead(gaMeasurementId), ...createAirAdSenseHead(adsenseClientId)],
    tableOfContents: false,
    sidebar,
  };
}
