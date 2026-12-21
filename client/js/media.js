const MAX_TOTAL_BYTES = 15 * 1024 * 1024;
const MAX_SERVER_PAYLOAD = 22_000_000;
const ALLOWED_IMG_MIME = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const ALLOWED_VID_MIME = new Set(['video/mp4', 'video/webm', 'video/quicktime']);
const ALLOWED_MEDIA_MIME = new Set([...ALLOWED_IMG_MIME, ...ALLOWED_VID_MIME]);

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1048576).toFixed(2)} MB`;
}

function fileExtLabel(name) {
  const m = String(name || '').match(/\.([A-Za-z0-9]{1,6})$/);
  return m ? m[1].toUpperCase() : 'FILE';
}

function isAllowedEnvelopeMime(mime) {
  return ALLOWED_MEDIA_MIME.has(mime) || mime === 'application/octet-stream';
}

function base64ToBlob(b64, mime) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

async function prepareMedia(file) {
  let blob = file;
  const rawType = String(file.type || '').toLowerCase();
  const isImage = ALLOWED_IMG_MIME.has(rawType);
  const isVideo = ALLOWED_VID_MIME.has(rawType);
  const isFile = !isImage && !isVideo;
  // Zero-XSS: non-image/non-video attachments are always stored as application/octet-stream (download-only)
  let mime = isImage || isVideo ? rawType : 'application/octet-stream';
  let name = (file.name || (isVideo ? 'clip.mp4' : (isImage ? 'image.png' : 'file.bin')))
    .replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 60);

  if (isImage && mime !== 'image/gif' && file.size > 650 * 1024) {
    const objUrl = URL.createObjectURL(file);
    try {
      const im = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = objUrl;
      });
      const maxSide = 1600;
      let w = im.naturalWidth;
      let h = im.naturalHeight;
      if (w > maxSide || h > maxSide) {
        const scale = maxSide / Math.max(w, h);
        w = Math.round(w * scale);
        h = Math.round(h * scale);
      }
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').drawImage(im, 0, 0, w, h);
      const webp = await new Promise((res) => c.toBlob(res, 'image/webp', 0.84));
      if (webp && webp.size < file.size) {
        blob = webp;
        mime = 'image/webp';
        name = name.replace(/\.[^.]+$/, '') + '.webp';
      }
    } catch {} finally {
      URL.revokeObjectURL(objUrl);
    }
  }

  const bytes = new Uint8Array(await blob.arrayBuffer());
  const previewUrl = isFile ? '' : URL.createObjectURL(blob);
  return { n: name, m: mime, bytes, size: bytes.byteLength, isVideo, isFile, ext: fileExtLabel(name), previewUrl };
}
