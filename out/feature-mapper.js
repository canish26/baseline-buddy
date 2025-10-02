"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_MAP = void 0;
exports.guessFeatureKey = guessFeatureKey;
// Small heuristic mapper: maps common tokens to baseline feature keys.
exports.FEATURE_MAP = {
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
function guessFeatureKey(token) {
    const lower = token.toLowerCase();
    for (const key of Object.keys(exports.FEATURE_MAP)) {
        if (lower.includes(key))
            return exports.FEATURE_MAP[key];
    }
    return undefined;
}
