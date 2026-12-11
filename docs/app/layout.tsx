import type { ReactNode } from 'react'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import RebloomLogo from '../components/RebloomLogo'
import 'nextra-theme-docs/style.css'
import '../globals.css'

export const metadata = {
  title: 'rebloom',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={
            <Navbar
              logo={<RebloomLogo className="text-2xl" />}
              projectLink="https://github.com/shuding/nextra-docs-template"
              chatLink="https://discord.com"
            />
          }
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/shuding/nextra-docs-template"
          footer={<Footer>Nextra Docs Template</Footer>}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
