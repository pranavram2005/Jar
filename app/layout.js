import './globals.css'

export const metadata = {
  title: 'One-Year Good Things Jar',
  description: 'A digital gratitude jar for collecting good moments throughout the year',
  icons: {
    icon: '/jar-emoji.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
