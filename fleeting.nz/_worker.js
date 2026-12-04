const siteOrigin = 'https://fleeting.nz';

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.origin !== siteOrigin && /^\/(?:events\/|p\/e\/)/.test(url.pathname)) {
      const canonical = new URL(siteOrigin);
      canonical.pathname = url.pathname;
      canonical.search = url.search;
      return new Response(null, {
        status: 302,
        headers: {
          location: canonical.toString(),
          'cache-control': 'no-store',
          'referrer-policy': 'no-referrer',
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
