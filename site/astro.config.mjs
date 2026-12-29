import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAirStarlightConfig } from '@air-robotics/docs-theme';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const robotSidebarPath = path.join(__dirname, 'src', 'generated', 'robot-sidebar.json');
const robotSidebar = fs.existsSync(robotSidebarPath)
  ? JSON.parse(fs.readFileSync(robotSidebarPath, 'utf8'))
  : [];

const gaMeasurementId = process.env.PUBLIC_GA_MEASUREMENT_ID?.trim() || undefined;
const adsenseClientId = process.env.PUBLIC_ADSENSE_CLIENT_ID?.trim() || undefined;

const starlightConfig = createAirStarlightConfig({
  title: 'AIR Robotics',
  description: 'Unified documentation hub for AIR Robotics open-source robots.',
  sidebar: [...robotSidebar],
  gaMeasurementId,
  adsenseClientId,
});

export default defineConfig({
  site: 'https://air-robotics.ai',
  output: 'static',
  integrations: [
    starlight({
      ...starlightConfig,
      components: {
        ...starlightConfig.components,
        Sidebar: './src/overrides/Sidebar.astro',
      },
    }),
  ],
});
