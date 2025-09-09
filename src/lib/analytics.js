
import UAParser from 'ua-parser-js';

export async function enrichClick() {
  const parser = new UAParser();
  const ua = parser.getResult();

  let ipInfo = {};
  try {
    const r = await fetch('https://ipapi.co/json/');
    if (r.ok) ipInfo = await r.json();
  } catch (e) {
    // ignore
  }

  return {
    at: new Date().toISOString(),
    referrer: document.referrer || '',
    screen: `${window.screen.width}x${window.screen.height}`,
    browser: `${ua.browser.name || ''} ${ua.browser.version || ''}`.trim(),
    os: `${ua.os.name || ''} ${ua.os.version || ''}`.trim(),
    device: ua.device.type || 'desktop',
    ip: ipInfo.ip || '',
    city: ipInfo.city || '',
    region: ipInfo.region || ipInfo.region_code || '',
    country: ipInfo.country_name || ipInfo.country || '',
    loc: ipInfo.loc || '', // "lat,long"
    error: null,
  };
}
