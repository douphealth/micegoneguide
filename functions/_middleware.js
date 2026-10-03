// Local candidate for functions/_middleware.js in douphealth/micegoneguide.
// Route only the existing start-here custom domain; preserve Pages/preview hosts.
export function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname !== 'start-here.micegoneguide.com') return context.next();
  const destination = new URL('https://micegoneguide.com/');
  destination.search = url.search;
  return new Response(null, {status: 301, headers: {Location: destination.href}});
}
