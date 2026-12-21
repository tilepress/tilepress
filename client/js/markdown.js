function escHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyEmphasis(s) {
  return s
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

function inlineMd(rawLine) {
  const safe = escHtml(rawLine.replace(/\u0000/g, ''));
  const tokens = [];
  const stash = (html) => {
    const key = `\u0000${tokens.length}\u0000`;
    tokens.push(html);
    return key;
  };

  let work = safe.replace(/`([^`\n]+)`/g, (_, codeText) => stash(`<code>${codeText}</code>`));
  work = work.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => (
    stash(`<a href="${url}" target="_blank" rel="noopener noreferrer">${applyEmphasis(label)}</a>`)
  ));
  work = applyEmphasis(work);
  return work.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || '');
}

function renderMd(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let code = false;
  let buf = [];
  let list = null;
  const closeList = () => {
    if (list) {
      out.push(`</${list}>`);
      list = null;
    }
  };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      closeList();
      if (!code) {
        code = true;
        buf = [];
      } else {
        out.push(`<pre><code>${escHtml(buf.join('\n'))}</code></pre>`);
        code = false;
      }
      continue;
    }
    if (code) {
      buf.push(line);
      continue;
    }
    const t = line.trim();
    if (!t) {
      closeList();
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(t)) {
      closeList();
      out.push('<hr>');
      continue;
    }
    const h = t.match(/^(#{1,3})\s+(.+)$/);
    if (h) {
      closeList();
      out.push(`<h${h[1].length}>${inlineMd(h[2])}</h${h[1].length}>`);
      continue;
    }
    if (t.startsWith('> ')) {
      closeList();
      out.push(`<blockquote>${inlineMd(t.slice(2))}</blockquote>`);
      continue;
    }
    const ul = t.match(/^[-*]\s+(.+)$/);
    if (ul) {
      if (list !== 'ul') {
        closeList();
        out.push('<ul>');
        list = 'ul';
      }
      out.push(`<li>${inlineMd(ul[1])}</li>`);
      continue;
    }
    const ol = t.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (list !== 'ol') {
        closeList();
        out.push('<ol>');
        list = 'ol';
      }
      out.push(`<li>${inlineMd(ol[1])}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${inlineMd(line)}</p>`);
  }
  if (code) out.push(`<pre><code>${escHtml(buf.join('\n'))}</code></pre>`);
  closeList();
  return out.join('\n');
}
