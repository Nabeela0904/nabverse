const TARGET_EMAIL = 'nabverse8@gmail.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

export interface EmailDispatchResult {
  ok: boolean;
  errorMessage?: string;
}

/**
 * Dispatches form submission fields directly to nabverse8@gmail.com via FormSubmit AJAX.
 */
export async function sendSubmissionToNabverse(
  subject: string,
  replyTo: string,
  fields: Record<string, string>
): Promise<EmailDispatchResult> {
  try {
    const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _replyto: replyTo,
        _template: 'table',
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || (data && data.success === 'false')) {
      return {
        ok: false,
        errorMessage:
          (data && typeof data.message === 'string' && data.message) ||
          'Unable to send right now. Please try again or email nabverse8@gmail.com directly.',
      };
    }

    return { ok: true };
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
