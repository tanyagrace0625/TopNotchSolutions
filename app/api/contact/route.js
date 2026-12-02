import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = {
  name: 100,
  email: 254,
  business: 120,
  service: 120,
  message: 5000,
};

function isValidField(value, maxLength, required = false) {
  return typeof value === 'string'
    && value.length <= maxLength
    && (!required || value.trim().length > 0);
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const { name, email, business = '', service = '', message } = payload;
  if (
    !isValidField(name, MAX_LENGTHS.name, true)
    || !isValidField(email, MAX_LENGTHS.email, true)
    || !EMAIL_PATTERN.test(email.trim())
    || !isValidField(business, MAX_LENGTHS.business)
    || !isValidField(service, MAX_LENGTHS.service)
    || !isValidField(message, MAX_LENGTHS.message, true)
  ) {
    return Response.json({ error: 'Please check the form fields and try again.' }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const port = Number(process.env.SMTP_PORT || 465);

  if (!host || !user || !password || !recipient || !Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('Contact email is not configured. Set the SMTP and CONTACT_TO_EMAIL environment variables.');
    return Response.json({ error: 'Email delivery is not configured yet.' }, { status: 503 });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const text = [
    'New message from the TopNotch website contact form',
    '',
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Business: ${business.trim() || 'Not provided'}`,
    `Service: ${service.trim() || 'Not provided'}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n');

  let transporter;
  let timeoutId;
  try {
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass: password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });

    await Promise.race([
      transporter.sendMail({
        from: { name: 'Top-Notch Solutions', address: user },
        to: recipient,
        replyTo: cleanEmail,
        subject: 'New website contact inquiry',
        text,
      }),
      new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error('SMTP delivery timed out.')), 18000);
      }),
    ]);
  } catch (error) {
    console.error('Unable to deliver contact form email:', error);
    return Response.json({ error: 'We could not deliver the email notification.' }, { status: 502 });
  } finally {
    clearTimeout(timeoutId);
    transporter?.close();
  }

  return Response.json({ message: 'Your message was sent.' });
}
