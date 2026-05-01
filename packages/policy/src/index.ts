export type SensitiveSurface =
  | 'auth'
  | 'payment'
  | 'security'
  | 'public_api'
  | 'migration'
  | 'infra'
  | 'none';

export function evaluatePolicy(surface: SensitiveSurface) {
  if (surface === 'none') {
    return { allowed: true, approval: 'auto_allowed' as const };
  }

  if (surface === 'migration') {
    return { allowed: false, approval: 'blocked_without_manual_override' as const };
  }

  return { allowed: true, approval: 'review_required' as const };
}