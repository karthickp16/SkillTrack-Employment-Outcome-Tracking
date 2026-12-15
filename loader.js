/* SkillTrack static asset loader. Gzipped app fragments are inflated and joined in-browser. */
(async function () {
  const appRoot = document.getElementById('app');
  async function readBytes(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    let bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
      if (!('DecompressionStream' in window)) throw new Error('This browser does not support gzip decompression. Please use an updated browser.');
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    }
    return bytes;
  }
  function join(parts) {
    const size = parts.reduce((n, part) => n + part.length, 0);
    const joined = new Uint8Array(size);
    let offset = 0;
    for (const part of parts) { joined.set(part, offset); offset += part.length; }
    return joined;
  }
  try {
    const paths = ['app.part1.js.gz', 'app.part2.js.gz', 'app.part3.js.gz'];
    const [cssBytes, ...jsParts] = await Promise.all(['styles.css.gz', ...paths].map(readBytes));
    const css = new TextDecoder('utf-8').decode(cssBytes);
    const js = new TextDecoder('utf-8').decode(join(jsParts));
    const style = document.createElement('style');
    style.id = 'skilltrack-app-styles';
    style.textContent = css;
    document.head.appendChild(style);
    const scriptUrl = URL.createObjectURL(new Blob([js], { type: 'text/javascript' }));
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = scriptUrl;
      script.onload = resolve;
      script.onerror = () => reject(new Error('SkillTrack application script failed to start.'));
      document.body.appendChild(script);
    });
    URL.revokeObjectURL(scriptUrl);
  } catch (error) {
    console.error('SkillTrack startup failed:', error);
    appRoot.innerHTML = `<main style="font-family:system-ui;max-width:720px;margin:12vh auto;padding:24px;color:#14263a"><h1>SkillTrack could not start</h1><p>${String(error.message || error)}</p><p>Reload the page. If the issue continues, contact the project team.</p></main>`;
  }
})();