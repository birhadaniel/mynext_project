import type { DefaultSeoProps } from 'next-seo'

const config: DefaultSeoProps = {
  title: 'LaunchForm | Smart Forms for Your Business',
  description: 'Create beautiful, smart forms with conditional logic to collect and manage information from your customers.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://launchform.com/',
    siteName: 'LaunchForm',
    images: [
      {
        url: 'https://launchform.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LaunchForm - Smart Forms for Your Business',
      },
    ],
  },
  twitter: {
    handle: '@launchform',
    site: '@launchform',
    cardType: 'summary_large_image',
  },
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
  ],
}

export default config