// Sending events to Mixpanel from the landing's own pages (/uninstalled, /welcome). The extension sends
// its events itself; these pages send the few that only a web page can see, under the install's ID.
//
// The token comes from the page's environment (`PUBLIC_ENV__MIXPANEL_TOKEN`, see `.env.example`), never
// from the URL the extension opens.

export type MixpanelEvent = { event: string; properties: Record<string, string | number | boolean> };

/**
 * Sends the event. Form-encoded `data=` is what Mixpanel's own browser SDK uses — a simple request, so
 * there is no CORS preflight to fail. `ip=1` lets Mixpanel geolocate from this request, like the
 * extension's own events carry the user's IP. `keepalive` lets the request finish when the page
 * navigates away right after (a CTA that leaves the page).
 */
export async function sendToMixpanel(event: MixpanelEvent): Promise<void> {
  const response = await fetch('https://api.mixpanel.com/track?ip=1&verbose=1', {
    method: 'POST',
    body: new URLSearchParams({ data: JSON.stringify([event]) }),
    keepalive: true,
  });
  const result = await response.json().catch(() => null);

  if (!response.ok || result?.status !== 1) {
    console.log(`${event.event} event was not accepted`, response.status, result);
  }
}
