/**
 * Storybook's Vite builder discovers a Vite config next to `.storybook/` and
 * treats its `public/` directory as static files in production builds.
 *
 * The docs app deploys the Storybook output from `public/storybook`, so
 * copying `public/` into the catalog would copy the catalog into itself (and
 * duplicate the agent corpus) on every build. Stories do not use docs public
 * assets, so keep the Vite public directory disabled.
 */
const viteConfig = {
  publicDir: false,
};

export default viteConfig;
