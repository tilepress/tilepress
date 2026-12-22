const HAS_API = location.protocol === 'http:' || location.protocol === 'https:';
const API_PREFIX = location.pathname.startsWith('/p/') ? '/p/api' : '/api';
const API_BASE = `${API_PREFIX}/notes`;
const TTL_STEPS = ['5', '15', '30', '60', '180', '1440'];

const $ = (id) => document.getElementById(id);
const el = {
  brandBtn: $('brandBtn'),
  hero: $('hero'),
  tabs: document.querySelectorAll('.tab'),
  paneRead: $('pane-read'),
  paneWrite: $('pane-write'),
  writeForm: $('writeForm'),
  paneP2p: $('pane-p2p'),
  p2pDropZone: $('p2pDropZone'),
  p2pFileInput: $('p2pFileInput'),
  p2pJoinRow: $('p2pJoinRow'),
  p2pCodeInput: $('p2pCodeInput'),
  p2pJoinBtn: $('p2pJoinBtn'),
  p2pCodeBanner: $('p2pCodeBanner'),
  p2pCodeText: $('p2pCodeText'),
  p2pPanel: $('p2pPanel'),
  p2pFileName: $('p2pFileName'),
  p2pFileSize: $('p2pFileSize'),
  p2pLinkBox: $('p2pLinkBox'),
  p2pTabWarn: $('p2pTabWarn'),
  p2pFallbackRow: $('p2pFallbackRow'),
  p2pFallbackToggle: $('p2pFallbackToggle'),
  p2pQrBox: $('p2pQrBox'),
  p2pFill: $('p2pFill'),
  p2pDot: $('p2pDot'),
  p2pStatusText: $('p2pStatusText'),
  p2pSpeed: $('p2pSpeed'),
  p2pCopyBtn: $('p2pCopyBtn'),
  p2pQrBtn: $('p2pQrBtn'),
  p2pDiskBtn: $('p2pDiskBtn'),
  p2pSaveBtn: $('p2pSaveBtn'),
  p2pRecvList: $('p2pRecvList'),
  p2pStopBtn: $('p2pStopBtn'),
  mainCard: $('mainCard'),
  clearBtn: $('clearBtn'),
  langSelect: $('langSelect'),
  ttlStamp: $('ttlStamp'),
  stampRingText: $('stampRingText'),
  ttlStampNum: $('ttlStampNum'),
  ttlStampUnit: $('ttlStampUnit'),
  codeInput: $('codeInput'),
  keyBox: $('keyBox'),
  readKey: $('readKey'),
  readStatus: $('readStatus'),
  fileBtn: $('fileBtn'),
  fileInput: $('fileInput'),
  demoBtn: $('demoBtn'),
  openBtn: $('openBtn'),
  writeInput: $('writeInput'),
  addImgBtn: $('addImgBtn'),
  imgInput: $('imgInput'),
  attachInfo: $('attachInfo'),
  quotaBar: $('quotaBar'),
  quotaFill: $('quotaFill'),
  thumbs: $('thumbs'),
  writeKey: $('writeKey'),
  ttlSelect: $('ttlSelect'),
  burnToggle: $('burnToggle'),
  writeStatus: $('writeStatus'),
  modeHint: $('modeHint'),
  offlineBtn: $('offlineBtn'),
  shortBtn: $('shortBtn'),
  outBox: $('outBox'),
  outTitle: $('outTitle'),
  shortUrlBox: $('shortUrlBox'),
  burnSelfWarn: $('burnSelfWarn'),
  outInfo: $('outInfo'),
  qrBtn: $('qrBtn'),
  qrBox: $('qrBox'),
  outCode: $('outCode'),
  proofToggle: $('proofToggle'),
  proofBox: $('proofBox'),
  copyMainBtn: $('copyMainBtn'),
  newDropBtn: $('newDropBtn'),
  downloadBtn: $('downloadBtn'),
  revokeBtn: $('revokeBtn'),
  readerView: $('readerView'),
  readerBadge: $('readerBadge'),
  readerBody: $('readerBody'),
  readerGallery: $('readerGallery'),
  sendNewBtn: $('sendNewBtn'),
  fontBtn: $('fontBtn'),
  copyTextBtn: $('copyTextBtn'),
  closeReaderBtn: $('closeReaderBtn'),
  toast: $('toast')
};

const state = {
  activeTab: 'write',
  lastOutput: '',
  lastOfflinePayload: '',
  lastDecoded: '',
  loadedRemote: null,
  attachedMedia: [],
  readerObjectUrls: [],
  toastTimer: null,
  lastCreatedId: '',
  lastDeleteToken: '',
  outExpiresAtMs: 0,
  outBaseInfo: '',
  countdownTimer: null,
  revokeTimer: null,
  revokeArmed: false
};

function resetRevokeConfirm() {
  state.revokeArmed = false;
  if (state.revokeTimer) { clearTimeout(state.revokeTimer); state.revokeTimer = null; }
  if (el.revokeBtn) {
    el.revokeBtn.classList.remove('confirming');
    el.revokeBtn.textContent = tr('revokeBtn');
  }
}

function stopOutCountdown() {
  if (state.countdownTimer) { clearInterval(state.countdownTimer); state.countdownTimer = null; }
  state.outExpiresAtMs = 0;
  state.outBaseInfo = '';
}

function renderOutCountdown() {
  if (!state.outExpiresAtMs || !el.outInfo) return;
  const remSec = Math.max(0, Math.floor((state.outExpiresAtMs - Date.now()) / 1000));
  if (remSec <= 0) {
    el.outInfo.textContent = `${state.outBaseInfo} · ${tr('expiredTag')}`;
    stopOutCountdown();
    return;
  }
  const h = Math.floor(remSec / 3600);
  const m = Math.floor((remSec % 3600) / 60);
  const s = remSec % 60;
  const clock = h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  el.outInfo.textContent = `${state.outBaseInfo} · ${tr('expiresIn', { t: clock })}`;
}

function startOutCountdown(expiresIso, baseInfo) {
  stopOutCountdown();
  state.outBaseInfo = baseInfo;
  state.outExpiresAtMs = expiresIso ? Date.parse(expiresIso) : 0;
  if (!state.outExpiresAtMs || Number.isNaN(state.outExpiresAtMs)) {
    el.outInfo.textContent = baseInfo;
    return;
  }
  renderOutCountdown();
  state.countdownTimer = setInterval(renderOutCountdown, 1000);
}

function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2000);
}

function setStatus(node, msg, type = 'err') {
  if (!msg) { node.className = 'status'; node.textContent = ''; return; }
  node.textContent = msg;
  node.className = `status show ${type}`;
}

async function copyText(str) {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(str); return true; } } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = str; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
  } catch { return false; }
}

function switchTab(name) {
  state.activeTab = name;
  el.tabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
  el.readerView.classList.remove('show');
  el.paneWrite.classList.toggle('active', name === 'write');
  el.paneP2p.classList.toggle('active', name === 'p2p');
  el.paneRead.classList.toggle('active', name === 'read');
  el.hero.style.display = name === 'write' ? 'flex' : 'none';
  el.ttlStamp?.classList.toggle('hidden', name !== 'write');
  document.querySelector('.app')?.classList.toggle('compact-mode', name !== 'write');
}

function toggleQrBox(boxEl, url) {
  if (!boxEl || !url) return;
  if (!boxEl.classList.contains('hidden')) {
    boxEl.classList.add('hidden');
    return;
  }
  const svg = renderQrSvg(url, 156);
  if (!svg) return;
  boxEl.innerHTML = svg;
  boxEl.classList.remove('hidden');
}

function revokeReaderUrls() {
  state.readerObjectUrls.forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
  state.readerObjectUrls = [];
}

function totalAttachedBytes() {
  return state.attachedMedia.reduce((acc, x) => acc + x.size, 0);
}

function renderThumbs() {
  el.thumbs.innerHTML = '';
  state.attachedMedia.forEach((im, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'thumb';
    if (im.isVideo) {
      const v = document.createElement('video');
      v.src = im.previewUrl; v.muted = true; v.playsInline = true; v.preload = 'metadata';
      wrap.appendChild(v);
      const tag = document.createElement('span');
      tag.className = 'thumb-tag'; tag.textContent = 'VIDEO';
      wrap.appendChild(tag);
    } else if (im.isFile) {
      const box = document.createElement('div');
      box.className = 'thumb-file';
      const badge = document.createElement('span');
      badge.className = 'thumb-ext'; badge.textContent = im.ext || fileExtLabel(im.n);
      const fn = document.createElement('span');
      fn.className = 'thumb-fname'; fn.textContent = im.n; fn.title = im.n;
      box.append(badge, fn);
      wrap.appendChild(box);
    } else {
      const img = document.createElement('img');
      img.src = im.previewUrl; img.alt = im.n;
      wrap.appendChild(img);
    }
    const sz = document.createElement('span');
    sz.className = 'thumb-sz'; sz.textContent = formatBytes(im.size);
    const rm = document.createElement('button');
    rm.type = 'button'; rm.className = 'thumb-rm'; rm.textContent = '×';
    rm.addEventListener('click', () => {
      if (im.previewUrl) { try { URL.revokeObjectURL(im.previewUrl); } catch {} }
      state.attachedMedia.splice(idx, 1);
      renderThumbs();
    });
    wrap.append(sz, rm);
    el.thumbs.appendChild(wrap);
  });

  const used = totalAttachedBytes();
  const free = Math.max(0, MAX_TOTAL_BYTES - used);
  const pct = Math.min(100, (used / MAX_TOTAL_BYTES) * 100);
  el.quotaBar.classList.toggle('hidden', state.attachedMedia.length === 0);
  el.quotaFill.style.width = `${pct.toFixed(1)}%`;
  el.quotaFill.classList.toggle('warn', pct >= 85);
  el.attachInfo.textContent = state.attachedMedia.length
    ? tr('quotaUsed', { n: state.attachedMedia.length, used: formatBytes(used), free: formatBytes(free) })
    : tr('attachHint');
}

function clearAttachedMedia() {
  state.attachedMedia.forEach((x) => { if (x.previewUrl) { try { URL.revokeObjectURL(x.previewUrl); } catch {} } });
  state.attachedMedia = [];
  renderThumbs();
}

function showOversizedPrompt(file, remaining) {
  setStatus(el.writeStatus, tr('errTooLarge', { free: formatBytes(remaining) }));
  if (HAS_API && typeof p2p !== 'undefined') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'status-link';
    btn.textContent = tr('sendViaP2p');
    btn.addEventListener('click', () => {
      setStatus(el.writeStatus, '');
      switchTab('p2p');
      p2p.startSender(file);
    });
    el.writeStatus.appendChild(btn);
  }
}

async function addMediaFiles(fileList) {
  const items = Array.from(fileList || []);
  if (!items.length) return 0;
  let added = 0;
  const oversized = [];
  for (const f of items) {
    const used = totalAttachedBytes();
    const isCompressibleImg = ALLOWED_IMG_MIME.has(f.type) && f.type !== 'image/gif';
    if (!isCompressibleImg && used + f.size > MAX_TOTAL_BYTES) {
      oversized.push(f);
      continue;
    }
    const prep = await prepareMedia(f);
    if (used + prep.size > MAX_TOTAL_BYTES) {
      if (prep.previewUrl) { try { URL.revokeObjectURL(prep.previewUrl); } catch {} }
      oversized.push(f);
      continue;
    }
    prep.srcFile = f;
    state.attachedMedia.push(prep);
    added++;
    setStatus(el.writeStatus, '');
  }
  renderThumbs();
  if (oversized.length) {
    if (HAS_API && typeof p2p !== 'undefined') {
      switchTab('p2p');
      p2p.startSender(oversized);
    } else {
      showOversizedPrompt(oversized[0], 0);
    }
  }
  return added;
}

function showReader(result, badgeText) {
  revokeReaderUrls();
  const text = typeof result === 'string' ? result : (result.text || '');
  const images = typeof result === 'string' ? [] : (result.images || []);
  state.lastDecoded = text;
  el.readerBadge.textContent = badgeText || tr('decryptedBadge');
  el.readerBody.innerHTML = text ? renderMd(text) : '';
  el.readerBody.style.display = text ? 'block' : 'none';
  el.copyTextBtn.style.display = text ? 'inline-flex' : 'none';

  el.readerGallery.innerHTML = '';
  images.forEach((im) => {
    const item = document.createElement('div');
    item.className = 'gal-item';
    const isVid = ALLOWED_VID_MIME.has(im.m);
    const isImg = ALLOWED_IMG_MIME.has(im.m);
    const href = URL.createObjectURL(im.blob);
    state.readerObjectUrls.push(href);
    const safeName = im.n || (isVid ? 'clip.mp4' : (isImg ? 'image.png' : 'file.bin'));
    if (isVid) {
      const v = document.createElement('video');
      v.src = href; v.controls = true; v.playsInline = true; v.preload = 'metadata';
      item.appendChild(v);
    } else if (isImg) {
      const img = document.createElement('img');
      img.src = href; img.alt = safeName;
      item.appendChild(img);
    } else {
      const card = document.createElement('div');
      card.className = 'gal-file-card';
      const badge = document.createElement('span');
      badge.className = 'gal-file-badge'; badge.textContent = fileExtLabel(safeName);
      const sz = document.createElement('span');
      sz.className = 'gal-file-sz'; sz.textContent = formatBytes(im.blob.size);
      card.append(badge, sz);
      item.appendChild(card);
    }
    const foot = document.createElement('div');
    foot.className = 'gal-foot';
    const name = document.createElement('span');
    name.className = 'gal-name'; name.textContent = safeName;
    const dl = document.createElement('a');
    dl.className = 'btn btn-sm'; dl.textContent = tr('dlMedia');
    dl.href = href; dl.download = safeName.replace(/[^A-Za-z0-9._-]/g, '_');
    foot.append(name, dl); item.appendChild(foot); el.readerGallery.appendChild(item);
  });

  el.hero.style.display = 'none';
  el.paneRead.classList.remove('active');
  el.paneWrite.classList.remove('active');
  el.paneP2p.classList.remove('active');
  el.readerView.classList.add('show');
  el.ttlStamp?.classList.add('hidden');
}

function closeReader() {
  if (!el.readerView.classList.contains('show')) return;
  revokeReaderUrls();
  el.readerGallery.innerHTML = '';
  el.readerView.classList.remove('show');
  switchTab(state.activeTab);
}

function syncStamp(animate = false) {
  if (!el.ttlSelect || !el.ttlStampNum) return;
  const lang = el.langSelect ? el.langSelect.value : currentLang;
  const info = getStampData(lang, el.ttlSelect.value);
  if (el.stampRingText) el.stampRingText.textContent = info.ring;
  el.ttlStampNum.textContent = info.num;
  if (el.ttlStampUnit) el.ttlStampUnit.textContent = info.unit;
  if (el.ttlStamp) {
    el.ttlStamp.title = info.hint;
    el.ttlStamp.setAttribute('aria-label', info.hint);
    if (animate) {
      el.ttlStamp.classList.remove('pop');
      void el.ttlStamp.offsetWidth;
      el.ttlStamp.classList.add('pop');
    }
  }
}
