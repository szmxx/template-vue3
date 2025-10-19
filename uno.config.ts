import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

import { FileSystemIconLoader } from 'unplugin-icons/loaders'

const COLORLIST = ['primary', 'danger', 'warning', 'success', 'info', 'white', 'black']

export default defineConfig({
  shortcuts: [['center', 'flex items-center justify-center'], ['link', ' text-primary hover:text-primary/70 cursor-pointer underline']],
  rules: [
    [
      /^bg-(.*)$/,
      ([, c], { theme }) => {
        const [color, o = 100] = c.split('/')
        if (theme?.colors?.fill?.[color]) {
          return {
            background: `rgba(${theme?.colors?.fill?.[color]}, ${+o / 100})`,
          }
        }
        else {
          if (COLORLIST.includes(color)) {
            return {
              background: `rgba(${theme?.colors?.[color]}, ${+o / 100})`,
            }
          }
        }
      },
    ],
    [
      /^text-(.*)$/,
      ([, c], { theme }) => {
        const [color, o = 100] = c.split('/')
        if (theme?.colors?.text?.[color]) {
          return {
            color: `rgba(${theme?.colors?.text[color]}, ${+o / 100})`,
          }
        }
        else {
          if (COLORLIST.includes(color)) {
            return {
              color: `rgba(${theme?.colors[color]}, ${+o / 100})`,
            }
          }
        }
      },
    ],
    [
      /^border-(.*)$/,
      ([, c], { theme }) => {
        const [color, o = 100] = c.split('/')
        if (theme?.colors?.border?.[color]) {
          return {
            'border-color': `rgba(${theme?.colors?.border?.[color]}, ${
              +o / 100
            })`,
          }
        }
        else {
          if (COLORLIST.includes(color)) {
            return {
              'border-color': `rgba(${theme?.colors?.[color]}, ${+o / 100})`,
            }
          }
        }
      },
    ],
    [
      /^shadow-(.*)$/,
      ([, c], { theme }) => {
        const [color, o = 100] = c.split('/')
        if (theme?.colors?.shadow?.[color]) {
          return {
            '--un-shadow-color': `rgba(${theme?.colors?.shadow?.[color]}, ${
              +o / 100
            })`,
          }
        }
        else {
          if (COLORLIST.includes(color)) {
            return {
              '--un-shadow-color': `rgba(${theme?.colors?.[color]}, ${+o / 100})`,
            }
          }
        }
      },
    ],
  ],
  theme: {
    colors: {
      primary: 'var(--color-primary)',
      danger: 'var(--color-danger)',
      warning: 'var(--color-warning)',
      success: 'var(--color-success)',
      info: 'var(--color-info)',

      fill: {
        color: 'var(--fill-default)',
        secondary: 'var(--fill-secondary)',
        hover: 'var(--fill-hover)',
        dark: 'var(--fill-dark)',
      },

      text: {
        color: 'var(--text-default)',
        secondary: 'var(--text-secondary)',
        tertiary: 'var(--text-tertiary)',
        light: 'var(--text-light)',
      },

      border: {
        color: 'var(--border-default)',
        secondary: 'var(--border-secondary)',
      },
      shadow: {
        color: 'var(--color-shadow)',
      },
      white: 'var(--color-white)',
      black: 'var(--color-black)',
    },

    space: {
      1: '2px',
      2: '4px',
      3: '8px',
      4: '16px',
      5: '32px',
    },

    fontSize: {
      xl: ['20px', '1.2em'],
      lg: ['18px', '1.2em'],
      base: ['16px', '1.2em'],
      sm: ['14px', '1.2em'],
      xs: ['12px', '1.2em'],
    },

    borderRadius: {
      1: '4px',
      2: '8px',
      3: '16px',
      4: '32px',
      5: '64px',
    },

    boxShadow: {
      xs: '0px 1px 1px 0.1px',
      sm: '1px 1px 2px 0.1px',
      md: '1px 2px 4px 0.1px',
      lg: '2px 4px 4px 0.1px',
    },
  },
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1,
      extraProperties: {
        'mask-image': 'var(--un-icon)',
      },
      // 启用自定义图标集合
      collections: {
        custom: FileSystemIconLoader('./src/icon/svg', svg =>
          svg
            .replace(/(width|height)=['"](\w+)['"]/g, '')),
      },
    }),
    presetTypography(),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
})
