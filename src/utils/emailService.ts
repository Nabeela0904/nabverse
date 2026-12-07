const TARGET_EMAIL = 'nabverse8@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

export interface EmailDispatchPayload {
  accessKey: string;
  fromName: string;
  subject: string;
  senderName: string;
  senderEmail: string;
  fields: Record<string, string>;
}

export interface EmailDispatchResult {
  ok: boolean;
  provider?: 'web3forms' | 'formsubmit';
  errorMessage?: string;
}

/**
 * Dispatches form submissions directly to nabverse8@gmail.com.
 * Uses the configured Web3Forms access key first, falling back to FormSubmit AJAX if needed.
 */
export async function sendSubmissionToNabverse(
  payload: EmailDispatchPayload
): Promise<EmailDispatchResult> {
  // 1. Primary: Web3Forms (FormData payload matching configured NabVerse keys)
  try {
    const formData = new FormData();
    formData.append('access_key', payload.accessKey);
    formData.append('from_name', payload.fromName);
    formData.append('subject', payload.subject);
    formData.append('name', payload.senderName);
    formData.append('email', payload.senderEmail);
    formData.append('replyto', payload.senderEmail);

    for (const [key, value] of Object.entries(payload.fields)) {
      formData.append(key, value);
    }

    const w3Res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      body: formData,
    });
    const w3Data = await w3Res.json().catch(() => null);

    if (w3Res.ok && w3Data && (w3Data.success === true || w3Data.success === 'true')) {
      return { ok: true, provider: 'web3forms' };
    }
  } catch {
    // Fall through to FormSubmit backup
  }

  // 2. Automatic Backup: FormSubmit AJAX directly to nabverse8@gmail.com
  try {
    const fsRes = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.senderName,
        email: payload.senderEmail,
        ...payload.fields,
        _subject: payload.subject,
        _replyto: payload.senderEmail,
        _template: 'table',
      }),
    });

    const fsData = await fsRes.json().catch(() => null);

    if (fsRes.ok && fsData && (fsData.success === true || fsData.success === 'true')) {
      return { ok: true, provider: 'formsubmit' };
    }

    return {
      ok: false,
      errorMessage:
        (fsData && typeof fsData.message === 'string' && fsData.message) ||
        'Unable to send right now. Please try again or email nabverse8@gmail.com directly.',
    };
  } catch {
    return {
      ok: false,
      errorMessage: 'Network error while dispatching your form. Please try again or use direct email below.',
    };
  }
}

export function buildMailtoFallbackUrl(subject: string, fields: Record<string, string>): string {
  const bodyLines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
  return `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
