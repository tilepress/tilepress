const DEMO_TEXT = [
  '# Welcome to TilePress',
  '',
  'Every link is encrypted **inside your browser** using AES-GCM before it ever leaves your device.',
  '',
  '> The decryption key lives after the `#` symbol — browsers never send URL fragments to servers.',
  '',
  '- **Burn after read** keeps messages strictly in RAM and deletes them on first open.',
  '- Attach screenshots, photos, or short clips up to **15 MB** total, or switch to **Live P2P** for unlimited files.',
  '- Press `Esc` anytime to close this view instantly.'
].join('\n');

const p2p = createP2PController({ el, hasApi: HAS_API, toast, copyText, switchTab });

function syncModeUi() {
  if (!HAS_API) {
    el.shortBtn.classList.add('hidden');
    el.shortBtn.parentNode.insertBefore(el.offlineBtn, el.shortBtn);
    el.offlineBtn.className = 'btn btn-primary btn-lg';
    el.offlineBtn.textContent = tr('genOfflineBtn');
    el.modeHint.textContent = tr('offlineNote');
  } else {
    el.modeHint.textContent = tr('localNote');
  }
}

function syncKeyVisibility() {
  const parsed = state.loadedRemote?.parsed || parseSingleCode(el.codeInput.value);
  el.keyBox.classList.toggle('show', Boolean(parsed && parsed.flag === '1'));
}

async function fetchNoteMeta(id) {
  const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}/meta`, { method: 'GET' });
  if (res.status === 404) throw new Error('not_found');
  if (res.status === 429) throw new Error('rate_limit');
  if (!res.ok) throw new Error('fetch_err');
  return res.json();
}

async function fetchShortNote(id) {
  const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, { method: 'GET' });
  if (res.status === 404) throw new Error('not_found');
  if (res.status === 429) throw new Error('rate_limit');
  if (!res.ok) throw new Error('fetch_err');
  return res.json();
}

async function attemptOpen() {
  if (state.loadedRemote) {
    if (state.loadedRemote.parsed.flag === '1' && !el.readKey.value) { el.readKey.focus(); return; }
    try {
      const result = await decodeNote(state.loadedRemote.parsed, el.readKey.value);
      const badge = state.loadedRemote.burn ? tr('badgeBurnRam') : tr('decryptedBadge');
      state.loadedRemote = null; el.readKey.value = ''; setStatus(el.readStatus, '');
      showReader(result, badge);
    } catch { setStatus(el.readStatus, tr('errWrongPass')); }
    return;
  }

  const direct = parseSingleCode(el.codeInput.value);
  if (direct) {
    el.keyBox.classList.toggle('show', direct.flag === '1');
    if (direct.flag === '1' && !el.readKey.value) { el.readKey.focus(); return; }
    try {
      const result = await decodeNote(direct, el.readKey.value);
      el.readKey.value = ''; setStatus(el.readStatus, '');
      showReader(result, tr('badgeOffline'));
    } catch { setStatus(el.readStatus, direct.flag === '1' ? tr('errWrongPass') : tr('errInvalidCode')); }
    return;
  }

  const p2pRef = parseP2PRef(el.codeInput.value);
  if (p2pRef && HAS_API) { await p2p.startReceiver(p2pRef); return; }

  const bare = el.codeInput.value.trim().replace(/[\s-]/g, '');
  if (HAS_API && /^[a-z0-9]{5,10}$/i.test(bare) && !/[#/]/.test(el.codeInput.value)) {
    try {
      await fetchNoteMeta(bare.toLowerCase());
      el.codeInput.value = bare.toLowerCase();
    } catch (err) {
      if (err.message === 'not_found') { await p2p.startReceiver(bare.toLowerCase()); return; }
    }
  }

  const shortRef = parseShortRef(el.codeInput.value);
  if (shortRef && HAS_API) {
    el.openBtn.disabled = true;
    try {
      const data = await fetchShortNote(shortRef.id);
      const parsed = parseSingleCode(data.payload);
      if (!parsed) throw new Error('invalid');
      if (parsed.auto) {
        if (!shortRef.key) { setStatus(el.readStatus, tr('errMissingKey')); return; }
        const result = await decodeWithAutoKey(parsed, shortRef.key);
        setStatus(el.readStatus, '');
        showReader(result, data.burn ? tr('badgeBurnRam') : tr('decryptedBadge'));
        return;
      }
      if (parsed.flag === '1') {
        state.loadedRemote = { parsed, burn: Boolean(data.burn) };
        el.keyBox.classList.add('show');
        setStatus(el.readStatus, data.burn ? tr('burnFetchedPass') : tr('passRequiredMsg'), 'ok');
        el.readKey.focus();
        return;
      }
      const result = await decodeNote(parsed, '');
      setStatus(el.readStatus, '');
      showReader(result, data.burn ? tr('badgeBurnRam') : tr('decryptedBadge'));
    } catch (err) {
      const msg = err.message === 'not_found'
        ? tr('errNotFound')
        : (err.message === 'rate_limit' ? tr('errRateLimit') : (err.message === 'key' ? tr('errInvalidKey') : tr('errConn')));
      setStatus(el.readStatus, msg);
    } finally { el.openBtn.disabled = false; }
    return;
  }
  setStatus(el.readStatus, tr('errInvalidCode'));
}

function resetAll(switchToWrite = false) {
  stopOutCountdown();
  el.codeInput.value = ''; el.readKey.value = '';
  el.writeInput.value = ''; el.writeKey.value = '';
  clearAttachedMedia(); revokeReaderUrls();
  el.outCode.textContent = ''; el.shortUrlBox.textContent = '';
  el.qrBtn?.classList.add('hidden'); el.qrBox?.classList.add('hidden');
  el.burnSelfWarn?.classList.add('hidden');
  resetRevokeConfirm(); el.revokeBtn?.classList.add('hidden');
  el.proofToggle.classList.add('hidden'); el.proofBox.classList.add('hidden');
  el.readerGallery.innerHTML = '';
  el.outBox.classList.remove('show'); el.writeForm?.classList.remove('hidden'); el.keyBox.classList.remove('show');
  setStatus(el.readStatus, ''); setStatus(el.writeStatus, '');
  state.lastOutput = ''; state.lastOfflinePayload = ''; state.lastDecoded = '';
  state.loadedRemote = null; state.lastCreatedId = ''; state.lastDeleteToken = '';
  if (switchToWrite) { switchTab('write'); el.writeInput.focus(); }
  else closeReader();
}

el.tabs.forEach((t) => t.addEventListener('click', () => switchTab(t.dataset.tab)));
el.brandBtn.addEventListener('click', () => switchTab('write'));
el.codeInput.addEventListener('input', () => { state.loadedRemote = null; setStatus(el.readStatus, ''); syncKeyVisibility(); });
el.openBtn.addEventListener('click', attemptOpen);
el.readKey.addEventListener('keydown', (e) => { if (e.key === 'Enter') attemptOpen(); });
el.addImgBtn.addEventListener('click', () => el.imgInput.click());
el.imgInput.addEventListener('change', async (e) => { await addMediaFiles(e.target.files); el.imgInput.value = ''; });
$('msgMonoBtn')?.addEventListener('click', (e) => {
  const active = el.writeInput.classList.toggle('is-mono');
  e.currentTarget.classList.toggle('active', active);
});

el.writeInput.addEventListener('input', () => {
  const v = el.writeInput.value.trim();
  if (v.length > 40 && parseSingleCode(v)) {
    setStatus(el.writeStatus, tr('hintExistingCode'), 'ok');
  } else if (el.writeStatus.classList.contains('ok')) setStatus(el.writeStatus, '');
});

el.proofToggle.addEventListener('click', () => el.proofBox.classList.toggle('hidden'));
el.qrBtn?.addEventListener('click', () => toggleQrBox(el.qrBox, state.lastOutput));
el.p2pQrBtn?.addEventListener('click', () => toggleQrBox(el.p2pQrBox, p2p.getLink()));

el.shortBtn.addEventListener('click', async () => {
  const text = el.writeInput.value;
  if (!text.trim() && !state.attachedMedia.length) { setStatus(el.writeStatus, tr('errWriteEmpty')); el.writeInput.focus(); return; }
  const directFiles = state.attachedMedia.map((m) => m.srcFile).filter(Boolean);
  if ($('directToggle')?.checked && HAS_API && directFiles.length) {
    switchTab('p2p');
    p2p.startSender(directFiles);
    return;
  }
  el.shortBtn.disabled = true;
  try {
    const hasCustomKey = Boolean(el.writeKey.value);
    let payload = '';
    let autoKey = '';
    if (hasCustomKey) payload = await encodeNote(text, el.writeKey.value, state.attachedMedia);
    else ({ payload, autoKey } = await encodeWithAutoKey(text, state.attachedMedia));
    if (payload.length > MAX_SERVER_PAYLOAD) { setStatus(el.writeStatus, tr('errPayloadLimit')); return; }
    state.lastOfflinePayload = payload;
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ payload, ttlMinutes: parseInt(el.ttlSelect.value, 10), burn: el.burnToggle.checked })
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      if (res.status === 429) throw new Error('rate_limit');
      if (errBody.error === 'ram_full') throw new Error('ram_full');
      throw new Error('save_err');
    }
    const data = await res.json();
    const finalUrl = autoKey ? `${data.url}.${autoKey}` : data.url;
    state.lastOutput = finalUrl;
    state.lastCreatedId = data.id || '';
    state.lastDeleteToken = data.deleteToken || '';
    el.shortUrlBox.textContent = finalUrl;
    el.shortUrlBox.classList.remove('hidden');
    if (el.outTitle) el.outTitle.textContent = tr('outReadyTitle');
    el.burnSelfWarn?.classList.toggle('hidden', !data.burn);
    el.qrBtn?.classList.add('hidden');
    if (el.qrBox) {
      const svg = renderQrSvg(finalUrl, 148);
      if (svg) { el.qrBox.innerHTML = svg; el.qrBox.classList.remove('hidden'); }
    }
    resetRevokeConfirm();
    el.revokeBtn?.classList.toggle('hidden', !state.lastDeleteToken);
    el.outCode.classList.add('hidden');
    el.proofToggle.classList.remove('hidden');
    el.proofBox.classList.add('hidden');
    el.proofBox.textContent = payload.length > 220 ? `${payload.slice(0, 110)} … ${payload.slice(-56)} (${formatBytes(payload.length)})` : payload;
    const mediaTag = state.attachedMedia.length ? ` · ${tr('outFiles', { n: state.attachedMedia.length })}` : '';
    const baseInfo = `${data.burn ? tr('outBurnRam') : el.ttlSelect.selectedOptions[0].textContent}${mediaTag} · ${hasCustomKey ? tr('outPassLocked') : tr('outAutoKey')}`;
    startOutCountdown(data.expiresAt, baseInfo);
    el.writeForm?.classList.add('hidden');
    el.outBox.classList.add('show');
    setStatus(el.writeStatus, '');
    toast((await copyText(finalUrl)) ? tr('toastLinkCopied') : tr('toastLinkReady'));
  } catch (err) {
    const m = err.message === 'rate_limit' ? tr('errRateLimit') : (err.message === 'ram_full' ? tr('errRamFull') : tr('errCreateLink'));
    setStatus(el.writeStatus, m);
  } finally { el.shortBtn.disabled = false; }
});

el.offlineBtn.addEventListener('click', async () => {
  const text = el.writeInput.value;
  if (!text.trim() && !state.attachedMedia.length) { setStatus(el.writeStatus, tr('errWriteEmpty')); el.writeInput.focus(); return; }
  el.offlineBtn.disabled = true;
  try {
    stopOutCountdown();
    const code = await encodeNote(text, el.writeKey.value, state.attachedMedia);
    state.lastOutput = code; state.lastOfflinePayload = code; state.lastCreatedId = ''; state.lastDeleteToken = '';
    el.shortUrlBox.classList.add('hidden'); el.burnSelfWarn?.classList.add('hidden');
    el.qrBtn?.classList.add('hidden'); el.qrBox?.classList.add('hidden');
    resetRevokeConfirm(); el.revokeBtn?.classList.add('hidden');
    el.proofToggle.classList.add('hidden'); el.proofBox.classList.add('hidden');
    if (el.outTitle) el.outTitle.textContent = tr('outOfflineCode');
    el.outCode.textContent = code.length > 4000 ? `${code.slice(0, 1800)}… (${formatBytes(code.length)})` : code;
    el.outCode.classList.remove('hidden');
    el.outInfo.textContent = `${formatBytes(code.length)} · ${tr('outOfflineCode')}`;
    el.writeForm?.classList.add('hidden');
    el.outBox.classList.add('show');
    setStatus(el.writeStatus, '');
    toast((await copyText(code)) ? tr('toastCodeCopied') : tr('toastLinkReady'));
  } catch { setStatus(el.writeStatus, tr('errCreateCode')); }
  finally { el.offlineBtn.disabled = false; }
});

el.copyMainBtn.addEventListener('click', async () => { if (state.lastOutput) toast((await copyText(state.lastOutput)) ? tr('toastCopied') : tr('toastCopyErr')); });
el.downloadBtn.addEventListener('click', () => {
  const content = state.lastOfflinePayload || state.lastOutput;
  if (!content) return;
  const u = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a'); a.href = u; a.download = 'tilepress.txt';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 800);
});
el.revokeBtn?.addEventListener('click', async () => {
  if (!state.lastCreatedId || !state.lastDeleteToken) return;
  if (!state.revokeArmed) {
    state.revokeArmed = true;
    el.revokeBtn.classList.add('confirming');
    el.revokeBtn.textContent = tr('revokeConfirm');
    state.revokeTimer = setTimeout(resetRevokeConfirm, 4500);
    return;
  }
  resetRevokeConfirm();
  el.revokeBtn.disabled = true;
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(state.lastCreatedId)}`, {
      method: 'DELETE',
      headers: { 'X-Delete-Token': state.lastDeleteToken }
    });
    if (!res.ok && res.status !== 404) throw new Error('revoke');
    stopOutCountdown();
    state.lastCreatedId = ''; state.lastDeleteToken = ''; state.lastOutput = '';
    el.shortUrlBox.textContent = ''; el.burnSelfWarn?.classList.add('hidden');
    el.qrBtn?.classList.add('hidden'); el.qrBox?.classList.add('hidden');
    el.revokeBtn.classList.add('hidden'); el.outBox.classList.remove('show');
    el.writeForm?.classList.remove('hidden');
    toast(tr('revokedToast'));
  } catch {
    setStatus(el.writeStatus, tr('revokeErr'));
  } finally { el.revokeBtn.disabled = false; }
});

el.fileBtn.addEventListener('click', () => el.fileInput.click());
async function readFileObj(file) {
  if (!file) return;
  try {
    el.codeInput.value = (await file.text()).trim();
    state.loadedRemote = null; switchTab('read'); syncKeyVisibility();
    const p = parseSingleCode(el.codeInput.value);
    if (p && p.flag === '0' && !p.auto) await attemptOpen();
  } catch { setStatus(el.readStatus, tr('errReadFile')); }
}
el.fileInput.addEventListener('change', async (e) => { await readFileObj(e.target.files[0]); el.fileInput.value = ''; });
el.demoBtn?.addEventListener('click', async () => { el.codeInput.value = await encodeNote(DEMO_TEXT, ''); state.loadedRemote = null; syncKeyVisibility(); await attemptOpen(); });
el.fontBtn.addEventListener('click', () => { el.fontBtn.textContent = el.readerBody.classList.toggle('serif') ? 'Aa Sans' : 'Aa Serif'; });
el.copyTextBtn.addEventListener('click', async () => { if (state.lastDecoded) toast((await copyText(state.lastDecoded)) ? tr('toastCopied') : tr('toastCopyErr')); });
el.closeReaderBtn.addEventListener('click', closeReader);
el.sendNewBtn.addEventListener('click', () => resetAll(true));
el.newDropBtn?.addEventListener('click', () => resetAll(true));
el.clearBtn?.addEventListener('click', () => { resetAll(false); toast(tr('toastCleared')); });
el.p2pDropZone.addEventListener('click', () => el.p2pFileInput.click());
el.p2pDropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') el.p2pFileInput.click(); });
el.p2pFileInput.addEventListener('change', (e) => { const fs = Array.from(e.target.files || []); if (fs.length) p2p.startSender(fs); el.p2pFileInput.value = ''; });
el.p2pCopyBtn.addEventListener('click', async () => { const l = p2p.getLink(); if (l) toast((await copyText(l)) ? tr('toastCopied') : tr('toastCopyErr')); });
el.p2pStopBtn.addEventListener('click', () => { p2p.cleanup(true); toast(tr('p2pStoppedToast')); });
function joinP2PByCode() {
  const clean = (el.p2pCodeInput?.value || '').replace(/[^a-z0-9]/gi, '').toLowerCase();
  if (clean.length < 5 || clean.length > 10) { el.p2pCodeInput?.focus(); return; }
  if (el.p2pCodeInput) el.p2pCodeInput.value = '';
  p2p.startReceiver(clean);
}
el.p2pJoinBtn?.addEventListener('click', joinP2PByCode);
el.p2pCodeInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') joinP2PByCode(); });

document.querySelectorAll('.eye').forEach((b) => {
  b.addEventListener('click', () => { const inp = $(b.dataset.toggle); if (inp) inp.type = inp.type === 'password' ? 'text' : 'password'; });
});

document.addEventListener('paste', async (e) => {
  const items = Array.from(e.clipboardData?.items || []);
  const mediaFiles = items.filter((it) => it.kind === 'file' && ALLOWED_MEDIA_MIME.has(it.type)).map((it) => it.getAsFile()).filter(Boolean);
  if (mediaFiles.length && state.activeTab === 'write') { e.preventDefault(); const n = await addMediaFiles(mediaFiles); if (n) toast(tr('toastAttached', { n })); return; }
  const tag = (e.target?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;
  if (mediaFiles.length) { e.preventDefault(); switchTab('write'); const n = await addMediaFiles(mediaFiles); if (n) toast(tr('toastAttached', { n })); return; }
  const txt = (e.clipboardData?.getData('text/plain') || '').trim();
  if (parseSingleCode(txt) || (HAS_API && (parseShortRef(txt) || parseP2PRef(txt)))) { e.preventDefault(); el.codeInput.value = txt; state.loadedRemote = null; switchTab('read'); await attemptOpen(); }
});

['dragenter', 'dragover'].forEach((ev) => window.addEventListener(ev, (e) => { e.preventDefault(); el.mainCard.classList.add('drop-active'); }));
['dragleave', 'drop'].forEach((ev) => window.addEventListener(ev, (e) => { e.preventDefault(); el.mainCard.classList.remove('drop-active'); }));
window.addEventListener('drop', async (e) => {
  const files = Array.from(e.dataTransfer?.files || []);
  if (state.activeTab === 'p2p' && files.length) { await p2p.startSender(files); return; }
  if (state.activeTab === 'write' && files.length) { const n = await addMediaFiles(files); if (n) toast(tr('toastAttached', { n })); return; }
  const media = files.filter((f) => ALLOWED_MEDIA_MIME.has(f.type));
  if (media.length) { switchTab('write'); const n = await addMediaFiles(media); if (n) toast(tr('toastAttached', { n })); return; }
  if (files[0]) { await readFileObj(files[0]); return; }
  const txt = (e.dataTransfer?.getData('text/plain') || '').trim();
  const p2pId = parseP2PRef(txt);
  if (p2pId) { await p2p.startReceiver(p2pId); return; }
  if (txt) { el.codeInput.value = txt; state.loadedRemote = null; switchTab('read'); await attemptOpen(); }
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeReader(); });

el.ttlStamp?.addEventListener('click', () => {
  const idx = TTL_STEPS.indexOf(String(el.ttlSelect.value));
  el.ttlSelect.value = TTL_STEPS[(idx + 1) % TTL_STEPS.length];
  syncStamp(true);
});

if (el.langSelect) {
  const initialLang = applyLanguage(detectLanguage());
  el.langSelect.value = initialLang;
  el.langSelect.addEventListener('change', () => {
    applyLanguage(el.langSelect.value);
    syncModeUi();
    renderThumbs();
    syncStamp(true);
  });
}
syncModeUi();
renderThumbs();
el.ttlSelect.addEventListener('change', () => syncStamp(true));
syncStamp(false);

(async () => {
  const h = location.hash;
  if (!h || h.length < 2) return;
  let d = h.slice(1);
  try { d = decodeURIComponent(d); } catch {}
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  const p2pId = parseP2PRef(d);
  if (p2pId) { await p2p.startReceiver(p2pId); return; }
  el.codeInput.value = d;
  state.loadedRemote = null;
  switchTab('read');
  const shortRef = parseShortRef(d);
  if (shortRef && HAS_API) {
    try {
      const meta = await fetchNoteMeta(shortRef.id);
      if (meta.burn) {
        if (meta.locked && !shortRef.key) el.keyBox.classList.add('show');
        setStatus(el.readStatus, tr('burnGuardMsg'), 'ok');
        (meta.locked && !shortRef.key ? el.readKey : el.openBtn).focus();
        return;
      }
    } catch (err) {
      setStatus(el.readStatus, err.message === 'not_found' ? tr('errNotFound') : tr('errConn'));
      return;
    }
  }
  await attemptOpen();
})();
