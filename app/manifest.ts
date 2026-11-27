import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DHBVN Outage Tracker',
    short_name: 'DHBVN Outages',
    description:
      'Real-time power outage tracker for Haryana districts served by DHBVN.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a1118',
    theme_color: '#0a1118',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
