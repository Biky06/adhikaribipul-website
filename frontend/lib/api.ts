export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject?: string;
  projectType: string;
  budget?: string;
  message: string;
  _hp_company?: string;
}

interface ContactResponse {
  success: boolean;
  message?: string;
  error?: string;
  inquiryId?: string;
}

/**
 * Base URL of the CMS backend. Empty = same-origin (the full server build).
 * On static hosting (GitHub Pages) set NEXT_PUBLIC_API_BASE_URL to the running
 * server so inquiries are stored in the CMS instead of going through an
 * email-only relay.
 */
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '');

export async function submitContactInquiry(
  payload: ContactSubmissionPayload
): Promise<ContactResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = (await res.json().catch(() => null)) as ContactResponse | null;
    if (!data) {
      return {
        success: false,
        error: 'The server returned an unexpected response. Please email directly instead.',
      };
    }
    return data;
  } catch {
    return {
      success: false,
      error: 'Network unavailable. Please check your connection and try again.',
    };
  }
}

/**
 * Static hosting has no /api/contact, so the inquiry is POSTed to Web3Forms,
 * which emails it to the address the access key was issued for. The key is a
 * public, client-safe value — configure it as NEXT_PUBLIC_WEB3FORMS_KEY.
 */
export async function submitContactInquiryViaRelay(
  payload: ContactSubmissionPayload
): Promise<ContactResponse> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
  if (!accessKey) {
    return { success: false, error: 'No contact relay is configured.' };
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New inquiry — ${payload.name} (${payload.projectType})`,
        from_name: 'adhikaribipul-website',
        name: payload.name,
        email: payload.email,
        replyto: payload.email,
        project_type: payload.projectType,
        budget: payload.budget || 'Flexible / Discussion',
        inquiry_subject: payload.subject || 'Project Collaboration Inquiry',
        message: payload.message,
        botcheck: payload._hp_company || '',
      }),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!res.ok || !data?.success) {
      return { success: false, error: data?.message || 'The contact relay rejected the message.' };
    }

    return {
      success: true,
      message: 'Thank you for reaching out! Bipul will review your inquiry and reply promptly.',
    };
  } catch {
    return { success: false, error: 'The contact relay is unreachable right now.' };
  }
}
