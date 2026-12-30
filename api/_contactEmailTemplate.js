const logoUrl = 'https://leeplumbing.co.za/lee_plumbing_logo.png';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function detailRow(label, value, href) {
  const safeValue = escapeHtml(value || 'Not provided');
  const content = href
    ? `<a href="${escapeHtml(href)}" style="color:#123f78;text-decoration:none;">${safeValue}</a>`
    : safeValue;

  return `
    <tr>
      <td style="padding:13px 0;border-bottom:1px solid #e5ebf1;vertical-align:top;width:34%;">
        <span style="font-size:11px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:#607286;font-weight:700;">${escapeHtml(label)}</span>
      </td>
      <td style="padding:13px 0;border-bottom:1px solid #e5ebf1;vertical-align:top;color:#172635;font-size:15px;line-height:22px;word-break:break-word;">
        ${content}
      </td>
    </tr>`;
}

export function buildContactEmailHtml({ name, organisation, email, phone, service, message }) {
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const rows = [
    detailRow('Name', name),
    detailRow('Organisation', organisation),
    detailRow('Email', email, `mailto:${email}`),
    detailRow('Phone', phone),
    detailRow('Service', service),
  ].join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>New website enquiry | Lee Plumbing</title>
  </head>
  <body style="margin:0;padding:0;background:#f7f9fb;font-family:Inter,'Helvetica Neue',Arial,sans-serif;color:#172635;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;background:#f7f9fb;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;max-width:640px;background:#ffffff;border:1px solid #e8edf2;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 22px;border-bottom:1px solid #e8edf2;">
                <img src="${logoUrl}" width="220" alt="Lee Plumbing" style="display:block;width:220px;max-width:100%;height:auto;border:0;">
              </td>
            </tr>
            <tr>
              <td style="padding:30px 32px 12px;">
                <p style="margin:0;color:#086bbf;font-size:11px;line-height:16px;letter-spacing:1.5px;font-weight:700;text-transform:uppercase;">Website enquiry</p>
                <h1 style="margin:8px 0 0;color:#081b4b;font-size:30px;line-height:36px;font-weight:700;letter-spacing:-0.5px;">A new enquiry has arrived.</h1>
                <p style="margin:12px 0 0;color:#536273;font-size:15px;line-height:24px;">Submitted through <a href="https://leeplumbing.co.za" style="color:#064a91;text-decoration:none;font-weight:600;">leeplumbing.co.za</a>. You can reply directly to the sender from this email.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 32px 24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;">
                  ${rows}
                </table>
                <h2 style="margin:26px 0 12px;color:#081b4b;font-size:19px;line-height:25px;font-weight:700;">Enquiry details</h2>
                <div style="padding:17px 18px;background:#eff9fe;border-left:3px solid #086bbf;border-radius:0 8px 8px 0;color:#263747;font-size:15px;line-height:25px;overflow-wrap:anywhere;">
                  ${safeMessage}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background:#081b4b;color:#d8e4f0;font-size:12px;line-height:19px;">
                Lee Plumbing<br>
                Netshivhazwaulu EO Holdings (Pty) Ltd<br>
                <a href="https://leeplumbing.co.za" style="color:#9adcf7;text-decoration:none;">leeplumbing.co.za</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
