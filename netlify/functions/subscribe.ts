import type { Handler } from '@netlify/functions';

const BEEHIIV_API_KEY = process.env.BEEHIIV_API_KEY!;
const BEEHIIV_PUBLICATION_ID = process.env.BEEHIIV_PUBLICATION_ID!;

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  let name = '';
  let email = '';
  try {
    ({ name = '', email } = JSON.parse(event.body ?? '{}'));
  } catch {
    return { statusCode: 400, body: 'Invalid JSON' };
  }

  if (!email) {
    return { statusCode: 400, body: 'Email is required' };
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${BEEHIIV_API_KEY}`,
      },
      body: JSON.stringify({
        email,
        first_name: name || undefined,
        reactivate_existing: true,
        send_welcome_email: true,
        utm_source: 'terrain-site',
      }),
    }
  );

  if (!res.ok) {
    const text = await res.text();
    console.error('Beehiiv error:', res.status, text);
    return { statusCode: 502, body: 'Subscription failed' };
  }

  return { statusCode: 200, body: 'OK' };
};
