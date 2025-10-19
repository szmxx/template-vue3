import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { visualizer } from 'rollup-plugin-visualizer'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import TurboConsole from 'unplugin-turbo-console/vite'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import Inspect from 'vite-plugin-inspect'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: ['log', 'debug', 'info'],
        drop_debugger: true,
      },
    } as any,
    // 添加构建优化选项
    rollupOptions: {
      output: {
        // 对第三方库进行单独打包，提高缓存效率
        manualChunks: {
          // 将较大的第三方库单独打包
          'vue-vendor': ['vue', 'vue-router'],
          'i18n-vendor': ['vue-i18n'],
          'alova-vendor': ['alova'],
          'utils-vendor': ['lodash-es', 'dayjs', 'nprogress', '@vueuse/core'],
        },
      },
    },
    // 启用 CSS 代码分割
    cssCodeSplit: true,
  },
  plugins: [
    vue(),
    UnoCSS(),
    Icons({
      compiler: 'vue3', // 或其他框架
      autoInstall: true,
      customCollections: {
        custom: FileSystemIconLoader('./src/icon/svg', svg =>
          svg
            .replace(/(width|height)=['"](\w+)['"]/g, '')),
      },
      iconCustomizer(collection, icon, props) {
        props.width = '1em'
        props.height = '1em'
      },
    }),
    Components({
      dirs: ['src/components'],
      // 自动导入的文件扩展名
      extensions: ['vue'],
      // 是否搜索子目录
      deep: true,
      // 生成类型声明文件的位置
      dts: 'components.d.ts',
      resolvers: [
        IconsResolver({
          customCollections: ['custom'],
        }),
      ],
    }),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia', '@vueuse/core', 'vitest', 'vue-i18n'],
      dirs: [
        './src/composables', // 自动扫描该目录下的 composables
      ],
      dts: true, // 自动生成类型声明文件
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: true,
      },
      resolvers: [
        IconsResolver({
          customCollections: ['custom'],
        }),
      ],
    }),
    TurboConsole(),
    vueDevTools(),
    Inspect(),
    visualizer({
      open: true, // 构建完成后自动打开浏览器
      gzipSize: true, // 显示 gzip 大小
      brotliSize: true, // 显示 brotli 大小
      filename: 'dist/stats.html', // 分析文件的输出路径
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
  },
  // 预构建优化
  optimizeDeps: {
    include: ['vue', 'vue-router', 'vue-i18n', 'pinia', '@vueuse/core'],
  },
})
