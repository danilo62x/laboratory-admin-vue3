import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
        { label: 'Requisições', icon: 'file-text', href: '/requisitions', badge: '12' },
      ],
    },
    {
      title: 'Cadastros',
      items: [
        { label: 'Pacientes', icon: 'users', href: '/patients' },
        { label: 'Exames', icon: 'chart', href: '/exams' },
        { label: 'Amostras', icon: 'package', href: '/samples' },
        { label: 'Médicos', icon: 'user', href: '/doctors' },
      ],
    },
    {
      title: 'Operações',
      items: [
        { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
        { label: 'Relatórios', icon: 'bar-chart', href: '/charts' },
        {
          label: 'Financeiro',
          icon: 'dollar',
          children: [
            { label: 'Faturas', icon: 'dollar', href: '/invoice' },
            { label: 'Cobrança', icon: 'tag', href: '/billing' },
          ],
        },
      ],
    },
    {
      title: 'Sistema',
      items: [
        {
          label: 'Configurações',
          icon: 'settings',
          children: [
            { label: 'Meu Perfil', icon: 'user', href: '/profile' },
            { label: 'Preferências', icon: 'settings', href: '/settings' },
          ],
        },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
