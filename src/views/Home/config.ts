// 布局配置文件

export interface LayoutConfig {
  path: string
  name: string
  title: string
  description: string
  icon: string
  color: string
}

// @unocss-include
export const LAYOUT_CONFIGS: LayoutConfig[] = [
  {
    path: '/blank',
    name: 'BlankLayoutPage',
    title: 'Blank Layout',
    description: 'Simple layout with no additional components',
    icon: 'i-tabler-file',
    color: 'text-primary',
  },
  {
    path: '/top-menu',
    name: 'TopMenuLayoutPage',
    title: 'Top Menu Layout',
    description: 'Layout with navigation bar at the top',
    icon: 'i-tabler-layout-navbar',
    color: 'text-success',
  },
  {
    path: '/main',
    name: 'MainLayoutPage',
    title: 'Main Layout',
    description: 'Classic layout with sidebar navigation',
    icon: 'i-tabler-layout-sidebar',
    color: 'text-warning',
  },
  {
    path: '/three-column',
    name: 'ThreeColumnLayoutPage',
    title: 'Three Column Layout',
    description: 'Layout with sidebar, content and optional right column',
    icon: 'i-tabler-layout-columns',
    color: 'text-danger',
  },
]
