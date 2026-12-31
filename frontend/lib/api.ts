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

export async function submitContactInquiry(
  payload: ContactSubmissionPayload
): Promise<ContactResponse> {
  try {
    const res = await fetch('/api/contact', {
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
