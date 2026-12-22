const P2P_ICE = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.cloudflare.com:3478' }
];
const P2P_CHUNK = 64 * 1024;
const P2P_COMPACT_BYTES = 16 * 1024 * 1024;
const P2P_API = location.pathname.startsWith('/p/') ? '/p/api/p2p' : '/api/p2p';
let p2pState = {
  roomId: null, token: '', role: null, pc: null, dc: null, es: null,
  files: [], link: '', recvUrls: [], diskWriter: null, writeChain: Promise.resolve()
};

function parseP2PRef(raw) {
  if (!raw) return null;
  const m = String(raw).trim().match(/(?:#?p2p:)([a-z0-9]{5,10})$/i);
  return m ? m[1].toLowerCase() : null;
}

function createP2PController({ el, hasApi, toast, copyText, switchTab }) {
  function setStatus(text, mode = '') {
    el.p2pStatusText.textContent = text;
    el.p2pDot.className = 'p2p-dot' + (mode ? ` ${mode}` : '');
  }

  function sendSignal(roomId, role, type, data = null) {
    return fetch(`${P2P_API}/${encodeURIComponent(roomId)}/signal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role, type, data })
    });
  }

  function cleanup(notifyServer = true) {
    if (notifyServer && p2pState.roomId) {
      if (p2pState.role === 'sender' && p2pState.token) {
        fetch(`${P2P_API}/${encodeURIComponent(p2pState.roomId)}`, {
          method: 'DELETE',
          headers: { 'X-Room-Token': p2pState.token }
        }).catch(() => {});
      } else if (p2pState.role === 'receiver') {
        sendSignal(p2pState.roomId, 'receiver', 'bye').catch(() => {});
      }
    }
    try { p2pState.es?.close(); } catch {}
    try { p2pState.dc?.close(); } catch {}
    try { p2pState.pc?.close(); } catch {}
    try { p2pState.diskWriter?.abort?.(); } catch {}
    p2pState.recvUrls.forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
    p2pState = {
      roomId: null, token: '', role: null, pc: null, dc: null, es: null,
      files: [], link: '', recvUrls: [], diskWriter: null, writeChain: Promise.resolve()
    };
    el.p2pFill.style.width = '0%';
    el.p2pSpeed.textContent = '';
    el.p2pLinkBox.classList.add('hidden');
    el.p2pCodeBanner?.classList.add('hidden');
    el.p2pJoinRow?.classList.remove('hidden');
    el.p2pTabWarn?.classList.add('hidden');
    el.p2pFallbackRow?.classList.add('hidden');
    el.p2pCopyBtn.classList.add('hidden');
    el.p2pQrBtn?.classList.add('hidden');
    el.p2pQrBox?.classList.add('hidden');
    el.p2pDiskBtn?.classList.add('hidden');
    el.p2pSaveBtn.classList.add('hidden');
    if (el.p2pRecvList) { el.p2pRecvList.innerHTML = ''; el.p2pRecvList.classList.add('hidden'); }
    el.p2pPanel.classList.remove('show');
    el.p2pDropZone.classList.remove('hidden');
  }

  async function streamFiles(dc, fileList) {
    const count = fileList.length;
    for (let i = 0; i < count; i++) {
      const file = fileList[i];
      if (dc.readyState !== 'open') return;
      const prefix = count > 1 ? `(${i + 1}/${count}) ` : '';
      el.p2pFileName.textContent = `${prefix}${file.name}`;
      el.p2pFileSize.textContent = formatBytes(file.size);
      dc.send(JSON.stringify({ kind: 'meta', idx: i, count, name: file.name, size: file.size, mime: file.type || 'application/octet-stream' }));
      const total = file.size;
      let offset = 0;
      const started = performance.now();
      setStatus(`${prefix}${tr('p2pSending')}`, 'live');

      while (offset < total) {
        if (dc.readyState !== 'open') return;
        if (dc.bufferedAmount > 2 * 1024 * 1024) {
          await new Promise((res) => { dc.onbufferedamountlow = () => { dc.onbufferedamountlow = null; res(); }; });
        }
        const slice = await file.slice(offset, offset + P2P_CHUNK).arrayBuffer();
        dc.send(slice);
        offset += slice.byteLength;
        const pct = total ? Math.min(100, (offset / total) * 100) : 100;
        el.p2pFill.style.width = `${pct.toFixed(1)}%`;
        const secs = Math.max(0.05, (performance.now() - started) / 1000);
        el.p2pSpeed.textContent = `${pct.toFixed(0)}% · ${(offset / 1048576 / secs).toFixed(1)} MB/s`;
      }
      dc.send(JSON.stringify({ kind: 'done', idx: i, count }));
    }
    setStatus(tr('p2pDelivered'), 'live');
    toast(tr('p2pDoneToast'));
  }

  async function startSender(fileOrList) {
    if (!hasApi) { toast(tr('p2pOnlineOnly')); return; }
    const fileList = Array.isArray(fileOrList)
      ? fileOrList.filter(Boolean)
      : (fileOrList && typeof fileOrList.length === 'number' && !fileOrList.name ? Array.from(fileOrList) : [fileOrList].filter(Boolean));
    if (!fileList.length) return;
    cleanup(true);
    p2pState.files = fileList;
    p2pState.role = 'sender';
    const totalBytes = fileList.reduce((acc, f) => acc + f.size, 0);
    el.p2pDropZone.classList.add('hidden');
    el.p2pJoinRow?.classList.add('hidden');
    el.p2pPanel.classList.add('show');
    el.p2pFileName.textContent = fileList.length > 1 ? tr('outFiles', { n: fileList.length }) : fileList[0].name;
    el.p2pFileSize.textContent = formatBytes(totalBytes);
    setStatus(tr('p2pCreating'));

    try {
      const res = await fetch(`${P2P_API}/rooms`, { method: 'POST' });
      if (!res.ok) throw new Error('room');
      const room = await res.json();
      p2pState.roomId = room.id;
      p2pState.token = room.token || '';
      p2pState.link = room.url;
      el.p2pLinkBox.textContent = room.url;
      el.p2pLinkBox.classList.remove('hidden');
      if (el.p2pCodeText && el.p2pCodeBanner) {
        const up = String(room.id || '').toUpperCase();
        el.p2pCodeText.textContent = up.length === 6 ? `${up.slice(0, 3)} ${up.slice(3)}` : up;
        el.p2pCodeBanner.classList.remove('hidden');
      }
      el.p2pTabWarn?.classList.remove('hidden');
      el.p2pFallbackRow?.classList.toggle('hidden', totalBytes > MAX_TOTAL_BYTES);
      el.p2pCopyBtn.classList.remove('hidden');
      el.p2pQrBtn?.classList.remove('hidden');
      if (el.p2pQrBox) {
        const svg = renderQrSvg(room.url, 156);
        if (svg) { el.p2pQrBox.innerHTML = svg; el.p2pQrBox.classList.remove('hidden'); }
      }
      setStatus(tr('p2pWaiting'));
      copyText(room.url).then((ok) => { if (ok) toast(tr('p2pCopied')); });

      let fallbackStarted = false;
      async function runEncryptedFallback() {
        if (fallbackStarted || totalBytes > MAX_TOTAL_BYTES || !el.p2pFallbackToggle?.checked) return false;
        fallbackStarted = true;
        setStatus(tr('p2pFallbackRunning'));
        try {
          const prepared = await Promise.all(fileList.map((f) => prepareMedia(f)));
          const { payload, autoKey } = await encodeWithAutoKey('', prepared);
          if (payload.length > MAX_SERVER_PAYLOAD) return false;
          const fbRes = await fetch(API_BASE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ payload, ttlMinutes: 60, burn: true })
          });
          if (!fbRes.ok) return false;
          const saved = await fbRes.json();
          const finalUrl = `${saved.url}.${autoKey}`;
          p2pState.link = finalUrl;
          el.p2pLinkBox.textContent = finalUrl;
          el.p2pCodeBanner?.classList.add('hidden');
          el.p2pTabWarn?.classList.add('hidden');
          el.p2pFallbackRow?.classList.add('hidden');
          if (el.p2pQrBox) {
            const svg = renderQrSvg(finalUrl, 156);
            if (svg) { el.p2pQrBox.innerHTML = svg; el.p2pQrBox.classList.remove('hidden'); }
          }
          el.p2pFill.style.width = '100%';
          setStatus(tr('p2pFallbackDone'), 'live');
          copyText(finalUrl).then((ok) => { if (ok) toast(tr('toastLinkCopied')); });
          return true;
        } catch {
          return false;
        }
      }

      const pc = new RTCPeerConnection({ iceServers: P2P_ICE });
      p2pState.pc = pc;
      pc.onicecandidate = (e) => {
        if (e.candidate && p2pState.roomId) sendSignal(p2pState.roomId, 'sender', 'candidate', e.candidate).catch(() => {});
      };
      pc.onconnectionstatechange = async () => {
        if (pc.connectionState === 'connected') setStatus(tr('p2pStreaming'), 'live');
        if (pc.connectionState === 'failed') {
          const switched = await runEncryptedFallback();
          if (!switched) setStatus(tr('p2pFirewallErr'), 'err');
        } else if (pc.connectionState === 'disconnected') setStatus(tr('p2pDisconnected'), 'err');
      };

      const dc = pc.createDataChannel('tilepress', { ordered: true });
      dc.binaryType = 'arraybuffer';
      dc.bufferedAmountLowThreshold = 512 * 1024;
      p2pState.dc = dc;
      let startedSending = false;
      const beginSend = () => {
        if (startedSending || dc.readyState !== 'open') return;
        startedSending = true;
        streamFiles(dc, fileList).catch(() => setStatus(tr('p2pTransferErr'), 'err'));
      };
      dc.onmessage = (m) => {
        if (typeof m.data === 'string') {
          try { if (JSON.parse(m.data).kind === 'rx_ready') beginSend(); } catch {}
        }
      };
      dc.onopen = () => { setStatus(tr('p2pPreparing'), 'live'); setTimeout(beginSend, 600); };
      dc.onerror = () => setStatus(tr('p2pChannelErr'), 'err');

      const es = new EventSource(`${P2P_API}/${encodeURIComponent(room.id)}/events?role=sender&token=${encodeURIComponent(room.token || '')}`);
      p2pState.es = es;
      es.onmessage = async (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'ready') {
          setStatus(tr('p2pPeerJoined'));
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          await sendSignal(room.id, 'sender', 'offer', offer);
        } else if (msg.type === 'answer' && msg.data) {
          await pc.setRemoteDescription(new RTCSessionDescription(msg.data));
        } else if (msg.type === 'candidate' && msg.data) {
          await pc.addIceCandidate(new RTCIceCandidate(msg.data)).catch(() => {});
        } else if (msg.type === 'bye') {
          setStatus(tr('p2pPeerClosed'));
        }
      };
    } catch {
      setStatus(tr('p2pStartErr'), 'err');
    }
  }

  function appendReceivedItem(name, size, url) {
    if (!el.p2pRecvList) return;
    el.p2pRecvList.classList.remove('hidden');
    const row = document.createElement('div');
    row.className = 'p2p-recv-item';
    const label = document.createElement('span');
    label.className = 'gal-name';
    label.textContent = `${name} (${formatBytes(size)})`;
    const link = document.createElement('a');
    link.className = 'btn btn-sm';
    link.textContent = tr('dlMedia');
    link.href = url;
    link.download = name;
    row.append(label, link);
    el.p2pRecvList.appendChild(row);
  }

  async function startReceiver(roomId) {
    if (!hasApi) { toast(tr('p2pOnlineOnly')); return; }
    cleanup(false);
    p2pState.roomId = roomId;
    p2pState.role = 'receiver';
    switchTab('p2p');
    el.p2pDropZone.classList.add('hidden');
    el.p2pJoinRow?.classList.add('hidden');
    el.p2pPanel.classList.add('show');
    el.p2pFileName.textContent = tr('p2pConnecting');
    el.p2pFileSize.textContent = '—';
    setStatus(tr('p2pJoining'));

    let meta = null;
    let chunks = [];
    let uncompactedBytes = 0;
    let received = 0;
    let started = 0;

    if (typeof window.showSaveFilePicker === 'function' && el.p2pDiskBtn) {
      el.p2pDiskBtn.classList.remove('hidden');
      el.p2pDiskBtn.onclick = async () => {
        try {
          const handle = await window.showSaveFilePicker({ suggestedName: meta?.name || 'tilepress-download' });
          const writer = await handle.createWritable();
          p2pState.diskWriter = writer;
          el.p2pDiskBtn.classList.add('hidden');
          const pending = chunks;
          chunks = [];
          uncompactedBytes = 0;
          p2pState.writeChain = (async () => { for (const part of pending) await writer.write(part); })();
          toast(tr('p2pDiskActive'));
        } catch {}
      };
    }

    const pc = new RTCPeerConnection({ iceServers: P2P_ICE });
    p2pState.pc = pc;
    pc.onicecandidate = (e) => {
      if (e.candidate && p2pState.roomId) sendSignal(p2pState.roomId, 'receiver', 'candidate', e.candidate).catch(() => {});
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'connected') setStatus(tr('p2pReceiving'), 'live');
      if (pc.connectionState === 'failed') setStatus(tr('p2pFirewallErr'), 'err');
    };

    pc.ondatachannel = (ev) => {
      const dc = ev.channel;
      dc.binaryType = 'arraybuffer';
      p2pState.dc = dc;
      const announceReady = () => {
        try { if (dc.readyState === 'open') dc.send(JSON.stringify({ kind: 'rx_ready' })); } catch {}
      };
      dc.onmessage = (m) => {
        if (typeof m.data === 'string') {
          const info = JSON.parse(m.data);
          if (info.kind === 'meta') {
            meta = info; chunks = []; uncompactedBytes = 0; received = 0; started = performance.now();
            const prefix = info.count > 1 ? `(${info.idx + 1}/${info.count}) ` : '';
            el.p2pFileName.textContent = `${prefix}${meta.name || 'file'}`;
            el.p2pFileSize.textContent = formatBytes(meta.size || 0);
            if (info.count > 1) el.p2pDiskBtn?.classList.add('hidden');
            setStatus(`${prefix}${tr('p2pReceiving')}`, 'live');
          } else if (info.kind === 'done' && meta) {
            el.p2pDiskBtn?.classList.add('hidden');
            if (p2pState.diskWriter) {
              const writer = p2pState.diskWriter;
              p2pState.diskWriter = null;
              p2pState.writeChain.then(() => writer.close()).then(() => {
                el.p2pFill.style.width = '100%';
                setStatus(tr('p2pSavedDisk'), 'live');
                toast(tr('p2pDoneToast'));
              }).catch(() => setStatus(tr('p2pTransferErr'), 'err'));
            } else {
              const blob = new Blob(chunks, { type: 'application/octet-stream' });
              chunks = [];
              const url = URL.createObjectURL(blob);
              p2pState.recvUrls.push(url);
              const safeName = (meta.name || 'download').replace(/[^A-Za-z0-9._-]/g, '_');
              if ((meta.count || 1) > 1) {
                appendReceivedItem(safeName, meta.size || blob.size, url);
                if (info.idx === info.count - 1) { el.p2pFill.style.width = '100%'; setStatus(tr('p2pReadySave'), 'live'); toast(tr('p2pDoneToast')); }
              } else {
                el.p2pSaveBtn.href = url; el.p2pSaveBtn.download = safeName; el.p2pSaveBtn.classList.remove('hidden');
                el.p2pFill.style.width = '100%'; setStatus(tr('p2pReadySave'), 'live');
                toast(tr('p2pDoneToast'));
              }
            }
          }
          return;
        }
        if (p2pState.diskWriter) {
          const buf = m.data;
          p2pState.writeChain = p2pState.writeChain.then(() => p2pState.diskWriter?.write(buf));
        } else {
          chunks.push(m.data);
          uncompactedBytes += m.data.byteLength;
          if (uncompactedBytes >= P2P_COMPACT_BYTES) { chunks = [new Blob(chunks)]; uncompactedBytes = 0; }
        }
        received += m.data.byteLength;
        const pct = Math.min(100, (received / (meta?.size || received || 1)) * 100);
        el.p2pFill.style.width = `${pct.toFixed(1)}%`;
        const secs = Math.max(0.05, (performance.now() - started) / 1000);
        el.p2pSpeed.textContent = `${pct.toFixed(0)}% · ${(received / 1048576 / secs).toFixed(1)} MB/s`;
      };
      dc.onopen = announceReady;
      dc.onerror = () => setStatus(tr('p2pChannelErr'), 'err');
      if (dc.readyState === 'open') announceReady();
    };

    const es = new EventSource(`${P2P_API}/${encodeURIComponent(roomId)}/events?role=receiver`);
    p2pState.es = es;
    es.onerror = () => { if (pc.connectionState !== 'connected') setStatus(tr('p2pRoomNotFound'), 'err'); };
    es.onmessage = async (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'offer' && msg.data) {
        await pc.setRemoteDescription(new RTCSessionDescription(msg.data));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        await sendSignal(roomId, 'receiver', 'answer', answer);
      } else if (msg.type === 'candidate' && msg.data) {
        await pc.addIceCandidate(new RTCIceCandidate(msg.data)).catch(() => {});
      }
    };
    await sendSignal(roomId, 'receiver', 'ready').catch(() => setStatus(tr('p2pRoomNotFound'), 'err'));
  }

  return { startSender, startReceiver, cleanup, getLink: () => p2pState.link };
}
