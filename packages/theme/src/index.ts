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
    iosUrl: 'https://apps.apple.com/app/air-robotics',
    androidUrl: 'https://play.google.com/store/apps/details?id=ai.airrobotics.app',
  },
  tagline: 'AI & Robotics, Built in the Open',
} as const;

export const AIR_NAV_ITEMS: readonly AirNavItem[] = [
  { label: 'Robots', href: '/robots/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Store', href: '/store/' },
] as const;

export const AIR_FOOTER_ITEMS: readonly AirNavItem[] = [
  { label: 'Robots', href: '/robots/' },
  { label: 'Docs', href: '/docs/' },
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
}

export function createAirStarlightConfig(options: AirStarlightOptions) {
  const {
    title,
    description = 'Unified documentation hub for Air Robotics open-source robots.',
    githubUrl = AIR_BRAND.githubOrgUrl,
    customCss = [],
    sidebar = [],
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
    tableOfContents: false,
    sidebar,
  };
}
