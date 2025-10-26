import { defineConfig } from 'vite'

export default defineConfig(async () => {
  const { default: twig } = await import('vite-plugin-twig-drupal');
  
  return {
    plugins: [
      twig({
        namespaces: {
          components: './components',
        },
        framework: 'react',
        functions: {
          create_attribute: (twigInstance) => twigInstance.extendFunction("create_attribute", () => () => ({})),
        },
        globalContext: {
          active_theme: 'storybook_theme',
        },
      }),
    ],
    server: {
      host: '0.0.0.0',
      port: 6006,
    },
  }
});
