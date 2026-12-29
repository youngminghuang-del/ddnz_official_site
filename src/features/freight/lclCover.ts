// Keep the responsive head preload and the picture in sync. The JPEG also
// remains the full-resolution zoom target for every language.
const media = '/media/freight-20260918';
export const lclCover = {
  original: media + '/mixed-cargo-loading.jpg',
  srcSet: media + '/ddp-mixed-480.webp 480w, ' + media + '/ddp-mixed-960.webp 960w',
  sizes: '(max-width: 640px) calc(100vw - 58px), (max-width: 900px) 300px, 420px',
} as const;
