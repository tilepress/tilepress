// Zero-dependency ISO/IEC 18004 QR Code SVG generator (Byte mode, ECC Level L, Versions 1-6, up to 134 bytes)
const QR_VERSIONS = [
  null,
  { dc: 19, ec: 7, blocks: 1 },
  { dc: 34, ec: 10, blocks: 1 },
  { dc: 55, ec: 15, blocks: 1 },
  { dc: 80, ec: 20, blocks: 1 },
  { dc: 108, ec: 26, blocks: 1 },
  { dc: 68, ec: 18, blocks: 2 }
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  return (a && b) ? GF_EXP[GF_LOG[a] + GF_LOG[b]] : 0;
}

function rsRemainder(data, ecLen) {
  let gen = new Uint8Array([1]);
  for (let i = 0; i < ecLen; i++) {
    const next = new Uint8Array(gen.length + 1);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], GF_EXP[i]);
    }
    gen = next;
  }
  const rem = new Uint8Array(ecLen);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecLen - 1] = 0;
    for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
  }
  return rem;
}

function buildQrCodewords(bytes) {
  let ver = 1;
  while (ver <= 6 && bytes.length > QR_VERSIONS[ver].dc * QR_VERSIONS[ver].blocks - 2) ver++;
  if (ver > 6) return null;
  const spec = QR_VERSIONS[ver];
  const totalData = spec.dc * spec.blocks;
  const bits = [];
  const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  for (let i = 0; i < 4 && bits.length < totalData * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = new Uint8Array(totalData);
  const byteLen = bits.length / 8;
  for (let i = 0; i < byteLen; i++) {
    let v = 0;
    for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
    dataCw[i] = v;
  }
  for (let i = byteLen, p = 0; i < totalData; i++, p ^= 1) dataCw[i] = p ? 0x11 : 0xec;

  if (spec.blocks === 1) {
    const ec = rsRemainder(dataCw, spec.ec);
    const all = new Uint8Array(totalData + spec.ec);
    all.set(dataCw, 0);
    all.set(ec, totalData);
    return { ver, codewords: all };
  }
  const b1 = dataCw.subarray(0, spec.dc);
  const b2 = dataCw.subarray(spec.dc);
  const e1 = rsRemainder(b1, spec.ec);
  const e2 = rsRemainder(b2, spec.ec);
  const all = new Uint8Array((spec.dc + spec.ec) * 2);
  let k = 0;
  for (let i = 0; i < spec.dc; i++) { all[k++] = b1[i]; all[k++] = b2[i]; }
  for (let i = 0; i < spec.ec; i++) { all[k++] = e1[i]; all[k++] = e2[i]; }
  return { ver, codewords: all };
}

function renderQrSvg(text, pxSize = 152) {
  const bytes = new TextEncoder().encode(text);
  const built = buildQrCodewords(bytes);
  if (!built) return '';
  const { ver, codewords } = built;
  const n = 17 + ver * 4;
  const grid = Array.from({ length: n }, () => new Uint8Array(n));
  const used = Array.from({ length: n }, () => new Uint8Array(n));
  const setMod = (r, c, dark) => {
    if (r >= 0 && r < n && c >= 0 && c < n) { grid[r][c] = dark ? 1 : 0; used[r][c] = 1; }
  };
  const placeFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inBox && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setMod(r0 + r, c0 + c, dark);
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);
  for (let i = 8; i < n - 8; i++) { setMod(6, i, i % 2 === 0); setMod(i, 6, i % 2 === 0); }
  if (ver >= 2) {
    const ac = n - 7;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        setMod(ac + r, ac + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
      }
    }
  }
  setMod(n - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!used[8][i]) used[8][i] = 1;
    if (!used[i][8]) used[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) { used[8][n - 1 - i] = 1; used[n - 1 - i][8] = 1; }

  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < n; step++) {
      const r = upward ? (n - 1 - step) : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = right - dx;
        if (used[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) bit ^= 1; // Mask 0
        grid[r][c] = bit;
      }
    }
    upward = !upward;
  }

  // Format bits for ECC Level L (01) + Mask 0 (000) => 0x77c4 (ISO/IEC 18004 Table C.1)
  const fmt = 0x77c4;
  const tlCoords = [[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[7,8],[8,8],[8,7],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0]];
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> i) & 1;
    grid[tlCoords[i][0]][tlCoords[i][1]] = bit;
    if (i < 8) grid[8][n - 1 - i] = bit;
    else grid[n - 15 + i][8] = bit;
  }

  const pad = 4;
  const dim = n + pad * 2;
  let pathD = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c]) pathD += `M${c + pad} ${r + pad}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${pxSize}" height="${pxSize}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${dim}" height="${dim}" rx="1.5" fill="#ffffff"/><path d="${pathD}" fill="#111111"/></svg>`;
}
