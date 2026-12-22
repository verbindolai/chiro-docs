import { defineConfig } from 'vitepress'

const base = process.env.BASE_PATH || '/'
const repo = 'https://github.com/verbindolai/chiro'

export default defineConfig({
  lang: 'en-US',
  title: 'chiro docs',
  description: 'How to install chiro, manage your personal documents with it and decide what AI agents can see.',
  base,
  head: [['link', { rel: 'icon', href: base + 'favicon.svg', type: 'image/svg+xml' }]],
  markdown: { image: { lazyLoading: true } },
  themeConfig: {
    logo: { light: '/images/wordmark-light.png', dark: '/images/wordmark-dark.png', alt: 'chiro' },
    siteTitle: 'Docs',
    search: { provider: 'local' },
    nav: [
      { text: 'Guide', link: '/', activeMatch: '^/(?!security|reference)' },
      { text: 'Permissions', link: '/security/', activeMatch: '^/security/' },
      { text: 'Reference', link: '/reference/', activeMatch: '^/reference/' }
    ],
    socialLinks: [{ icon: 'github', link: repo, ariaLabel: 'chiro on GitHub' }],
    outline: { level: [2, 3], label: 'On this page' },
    sidebar: [
      { text: 'Introduction', items: [
        { text: 'What is chiro?', link: '/' },
        { text: 'The vault', link: '/vault' },
        { text: 'Other document managers', link: '/compare' }
      ] },
      { text: 'Getting started', items: [
        { text: 'Install chiro', link: '/install' },
        { text: 'First setup and import', link: '/setup' },
        { text: 'Connect an AI agent', link: '/connect' }
      ] },
      { text: 'Using chiro', items: [
        { text: 'Inbox and plans', link: '/filing' },
        { text: 'Search and chat', link: '/search' },
        { text: 'Mirrors and backups', link: '/backups' }
      ] },
      { text: 'Permissions and security', items: [
        { text: 'Permissions and access', link: '/security/' },
        { text: 'Tiers and redaction', link: '/security/tiers' },
        { text: 'How a request is checked', link: '/security/gateway' },
        { text: 'Prompt injection', link: '/security/injection' },
        { text: 'Encryption', link: '/security/encryption' }
      ] },
      { text: 'Reference', items: [
        { text: 'Settings and commands', link: '/reference/' },
        { text: 'MCP tools', link: '/reference/mcp' }
      ] }
    ]
  }
})
