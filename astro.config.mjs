import { defineConfig } from 'astro/config';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  output: 'static',
  site: 'https://msosav.github.io',
  base: isGitHubPages ? '/watch-together-prototype' : '/',
});
