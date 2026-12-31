/**
 * Next.js Dynamic Robots Generator
 */
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/'],
    },
    sitemap: 'https://shivanshmishra.is-a.dev/sitemap.xml',
    host: 'https://shivanshmishra.is-a.dev',
  };
}
