export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.avioraceylon.com' || (url.hostname === 'avioraceylon.com' && url.protocol !== 'https:')) {
      url.hostname = 'avioraceylon.com';
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
