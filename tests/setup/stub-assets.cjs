// Lets plain Node (tsx) import data files that statically import images, exactly as Next.js does.
// Each image import resolves to { src, width, height } — the same shape as Next's StaticImageData.
for (const extension of ['.webp', '.png', '.jpg', '.jpeg', '.svg']) {
  require.extensions[extension] = (module, filename) => {
    module.exports = { default: { src: filename, width: 1, height: 1 }, __esModule: true };
  };
}
