// Node-only admin credential checks. `auth.ts` stays free of `fs` so middleware can
// import it; the stored credential lives here instead.

import {
  createPasswordHash,
  PASSWORD_MIN_LENGTH,
  verifyBootstrapPassword,
  verifyPasswordAgainstCredential,
} from './auth';
import { getAdminCredential, saveAdminCredential } from './store';
import type { AdminCredential } from './types';

/** True when the admin password is still the env/default one, never changed. */
export function usingDefaultPassword(): boolean {
  return getAdminCredential() === null;
}

export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  if (!candidate) return false;
  const credential = getAdminCredential();
  if (credential) return verifyPasswordAgainstCredential(candidate, credential);
  return verifyBootstrapPassword(candidate);
}

export interface PasswordChangeResult {
  ok: boolean;
  error?: string;
  credential?: AdminCredential;
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
): Promise<PasswordChangeResult> {
  if (!(await verifyAdminPassword(currentPassword))) {
    return { ok: false, error: 'Your current password is incorrect.' };
  }
  if (newPassword.length < PASSWORD_MIN_LENGTH) {
    return { ok: false, error: `Your new password must be at least ${PASSWORD_MIN_LENGTH} characters.` };
  }
  if (newPassword !== confirmPassword) {
    return { ok: false, error: 'The new password and confirmation do not match.' };
  }
  if (newPassword === currentPassword) {
    return { ok: false, error: 'Your new password must be different from the current one.' };
  }

  try {
    const credential = await createPasswordHash(newPassword);
    saveAdminCredential(credential);
    return { ok: true, credential };
  } catch {
    return { ok: false, error: 'Unable to save the new password on this server.' };
  }
}
