export const includesThaiRelease = import.meta.env.VITE_DDNZ_THAI_RELEASE === '1';
export const includesThaiPreview = includesThaiRelease || import.meta.env.DEV || import.meta.env.VITE_DDNZ_THAI_PREVIEW === '1';

export function isThaiPreviewEnabled() {
  return includesThaiRelease || import.meta.env.DEV || (
    includesThaiPreview && typeof document !== 'undefined' && document.documentElement.hasAttribute('data-thai-preview')
  );
}
