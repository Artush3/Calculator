import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isProd = mode === "production"

  return {
    base: isProd ? "/Calculator/" : "/",
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    css: {
      devSourcemap: true,
      modules: {
        // Поведение CSS-модулей
        scopeBehaviour: 'local',
        globalModulePaths: [],
        generateScopedName: undefined,
        hashPrefix: '',
        localsConvention: 'camelCaseOnly',
      },
      preprocessorOptions: {
        scss: {
          // Автоматически подключаем helpers во все SCSS-файлы
          additionalData: `
            @use '@/styles/helpers' as *;
          `,
        },
        less: {},
        stylus: {},
      },
    },
  }
})
