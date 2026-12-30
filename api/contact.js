import { buildContactEmailHtml } from './_contactEmailTemplate.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

function sendJson(response, status, payload) {
  response.setHeader('Cache-Control', 'no-store');
  return response.status(status).json(payload);
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  const origin = request.headers.origin;
  const requestHost = (request.headers['x-forwarded-host'] || request.headers.host || '').split(',')[0].trim();
  if (origin && requestHost) {
    try {
      if (new URL(origin).host.toLowerCase() !== requestHost.toLowerCase()) {
        return sendJson(response, 403, { error: 'Request origin is not allowed.' });
      }
    } catch {
      return sendJson(response, 403, { error: 'Request origin is not allowed.' });
    }
  }

  const body = request.body && typeof request.body === 'object' ? request.body : {};

  // Silently accept bot submissions without sending email.
  if (cleanText(body.website, 200)) return sendJson(response, 200, { ok: true });

  const name = cleanText(body.name, 120);
  const organisation = cleanText(body.organisation, 160);
  const email = cleanText(body.email, 254);
  const phone = cleanText(body.phone, 40);
  const service = cleanText(body.service, 120).replace(/[\r\n]+/g, ' ');
  const message = cleanText(body.message, 2000);

  if (!name || !emailPattern.test(email) || !service || message.length < 10) {
    return sendJson(response, 400, { error: 'Please provide valid contact details and an enquiry of at least 10 characters.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || 'info@leeplumbing.co.za';
  if (!apiKey || !from) {
    return sendJson(response, 503, { error: 'Email delivery is not configured.' });
  }

  const text = [
    'A new enquiry was submitted through leeplumbing.co.za.',
    '',
    `Name: ${name}`,
    `Organisation: ${organisation || 'Not provided'}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Service: ${service}`,
    '',
    'Enquiry:',
    message,
  ].join('\n');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${service}`,
        text,
        html: buildContactEmailHtml({ name, organisation, email, phone, service, message }),
      }),
    });

    if (!resendResponse.ok) {
      console.error('Resend rejected a contact enquiry with status', resendResponse.status);
      return sendJson(response, 502, { error: 'Email delivery failed.' });
    }

    return sendJson(response, 200, { ok: true });
  } catch {
    console.error('Could not reach Resend while sending a contact enquiry.');
    return sendJson(response, 502, { error: 'Email delivery failed.' });
  }
}
