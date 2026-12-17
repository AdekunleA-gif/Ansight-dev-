export const config = { matcher: '/:path*' };

export default function middleware() {
  return new Response('This site is currently unavailable.', {
    status: 503,
    headers: {
      'Content-Type': 'text/plain',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
