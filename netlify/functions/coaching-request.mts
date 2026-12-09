import type { Config, Context } from '@netlify/functions';

const COACHING_WINDOW_MS = 10 * 60 * 1000;
const COACHING_MAX_PER_WINDOW = 5;
const hitsByIp = new Map<string, number[]>();

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getEnv(name: string): string {
  return (
    (typeof Netlify !== 'undefined' ? Netlify.env.get(name) : undefined) ||
    process.env[name] ||
    ''
  ).trim();
}

export default async (req: Request, context: Context): Promise<Response> => {
  const ip =
    context.ip ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  const now = Date.now();
  const recent = (hitsByIp.get(ip) || []).filter((t) => now - t < COACHING_WINDOW_MS);
  if (recent.length >= COACHING_MAX_PER_WINDOW) {
    return Response.json(
      {
        error: 'Bạn gửi hơi nhanh, vui lòng đợi vài phút rồi thử lại nhé.',
        code: 'RATE_LIMITED',
      },
      { status: 429 }
    );
  }
  recent.push(now);
  hitsByIp.set(ip, recent);

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: 'Invalid JSON body.', code: 'BAD_JSON' }, { status: 400 });
  }

  const learnerName =
    typeof body.learnerName === 'string' ? body.learnerName.trim().slice(0, 100) : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim().slice(0, 160) : '';
  const schedule = typeof body.schedule === 'string' ? body.schedule.trim().slice(0, 100) : '';
  const trickySounds =
    typeof body.trickySounds === 'string' ? body.trickySounds.trim().slice(0, 500) : '';
  const completedCount =
    typeof body.completedCount === 'number' && Number.isFinite(body.completedCount)
      ? Math.max(0, Math.min(4200, Math.round(body.completedCount)))
      : 0;
  const languageMode =
    body.languageMode === 'en' || body.languageMode === 'vi' ? body.languageMode : 'bilingual';

  if (learnerName.length < 1 || contact.length < 3) {
    return Response.json(
      {
        error: 'Vui lòng nhập tên và Email hoặc Zalo/SĐT để Admin liên hệ lại nhé.',
        code: 'INVALID_INPUT',
      },
      { status: 400 }
    );
  }

  const resendApiKey = getEnv('RESEND_API_KEY');
  const adminEmails = (
    getEnv('ADMIN_NOTIFY_EMAIL') || 'vothithuthao15677@gmail.com,hello.escapeless@gmail.com'
  )
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.includes('@'));
  const fromEmail =
    getEnv('RESEND_FROM_EMAIL') || 'Escapeless English <onboarding@resend.dev>';

  if (!resendApiKey || adminEmails.length === 0) {
    return Response.json({ ok: true, emailed: false, reason: 'EMAIL_NOT_CONFIGURED' });
  }

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181B; max-width: 560px; line-height: 1.6;">
      <h2 style="margin: 0 0 12px; color: #0F766E;">Đăng ký buổi kèm 1-on-1 mới · Escapeless English</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #64748B; width: 150px;">Học viên:</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(learnerName)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748B;">Liên hệ (Email/Zalo):</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(contact)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748B;">Khung giờ mong muốn:</td><td style="padding: 6px 0;">${escapeHtml(schedule || 'Cuối tuần linh hoạt')}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748B;">Tiến độ hiện tại:</td><td style="padding: 6px 0;">Đã hoàn thành ${completedCount} bài học (${escapeHtml(languageMode)})</td></tr>
        <tr><td style="padding: 6px 0; color: #64748B; vertical-align: top;">Mục tiêu / Âm muốn sửa:</td><td style="padding: 6px 0;">${escapeHtml(trickySounds || '(Chưa ghi chú thêm)')}</td></tr>
      </table>
    </div>
  `;

  const textBody = [
    'Đăng ký buổi kèm 1-on-1 mới · Escapeless English',
    `Học viên: ${learnerName}`,
    `Liên hệ: ${contact}`,
    `Khung giờ: ${schedule || 'Cuối tuần linh hoạt'}`,
    `Tiến độ: ${completedCount} bài đã hoàn thành`,
    `Mục tiêu / Âm muốn sửa: ${trickySounds || '(Chưa ghi chú thêm)'}`,
  ].join('\n');

  try {
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: adminEmails,
        subject: `[Escapeless 1-on-1] ${learnerName} đăng ký buổi kèm cuối tuần`,
        html: htmlBody,
        text: textBody,
        ...(contact.includes('@') ? { reply_to: contact } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!emailRes.ok) {
      return Response.json({ ok: true, emailed: false, reason: 'EMAIL_PROVIDER_ERROR' });
    }
    return Response.json({ ok: true, emailed: true });
  } catch {
    return Response.json({ ok: true, emailed: false, reason: 'EMAIL_TIMEOUT' });
  }
};

export const config: Config = {
  path: '/api/coaching-request',
  method: ['POST'],
};
