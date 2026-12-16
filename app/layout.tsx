import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import 'nextra-theme-docs/style.css'

export const metadata: Metadata = {
  title: {
    default: 'BureauFlow Docs',
    template: '%s – BureauFlow Docs',
  },
  description: 'Alles über Ihren KI-Telefonassistenten',
  openGraph: {
    title: 'BureauFlow Dokumentation',
    description: 'Alles über Ihren KI-Telefonassistenten',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

const navbar = (
  <Navbar
    logo={<span style={{ fontWeight: 700 }}>📞 BureauFlow Docs</span>}
    projectLink="https://github.com/TomSub7/bureauflow-app"
    chatLink="mailto:info@bureauflow.de"
  />
)

const footer = <Footer>© 2026 Bureao Flow GmbH — bureauflow.de</Footer>

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/TomSub7/bureauflow-docs/tree/main"
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
