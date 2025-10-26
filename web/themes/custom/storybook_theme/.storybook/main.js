export default {
  stories: ['../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    const { mergeConfig } = await import('vite');
    const { default: viteConfig } = await import('../vite.config.js');
    const resolvedViteConfig = typeof viteConfig === 'function' ? await viteConfig() : viteConfig;
    return mergeConfig(config, resolvedViteConfig);
  },
};
