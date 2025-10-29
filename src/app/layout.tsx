import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import Provider from './providers'


const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = {
  title: '캔버스 연습',
  description: '캔버스 연습',
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={`${inter.className} bg-black`}>
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
  )
}