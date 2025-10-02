// Small heuristic mapper: maps common tokens to baseline feature keys.
export const FEATURE_MAP: Record<string, string> = {
  ':has': 'css-selectors-has',
  '::backdrop': 'css-pseudo-backdrop',
  'navigator.usb': 'webusb',
  'navigator.bluetooth': 'webbluetooth',
  'navigator.credentials': 'credential-management',
  'navigator.share': 'web-share',
  'intersectionobserver': 'intersection-observer',
  'resizeobserver': 'resize-observer',
  'paymentrequest': 'payment-request',
  'clipboard': 'clipboard-api'
};

export function guessFeatureKey(token: string): string | undefined {
  const lower = token.toLowerCase();
  for (const key of Object.keys(FEATURE_MAP)) {
    if (lower.includes(key)) return FEATURE_MAP[key];
  }
  return undefined;
}
