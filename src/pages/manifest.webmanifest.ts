import type { APIRoute } from 'astro';
import { url } from '../data/chapters';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: 'AL Academy',
      short_name: 'AL Academy',
      description: 'Leer AL-development voor Business Central, in hoofdstukken van 5 minuten.',
      lang: 'nl-BE',
      start_url: url(),
      scope: url(),
      id: url(),
      display: 'standalone',
      orientation: 'portrait',
      background_color: '#f3f2f1',
      theme_color: '#1f1f1f',
      icons: [
        { src: url('icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
        { src: url('icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
        { src: url('icons/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
