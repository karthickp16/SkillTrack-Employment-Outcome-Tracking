/* SkillTrack static asset loader. Gzipped assets are inflated in the browser. */
(async function () {
  const appRoot = document.getElementById('app');
  async function readAsset(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    let bytes = new Uint8Array(await response.arrayBuffer());
    // GitHub Pages may return the .gz bytes as-is or transparently decode them.
    if (bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
      if (!('DecompressionStream' in window)) throw new Error('This browser does not support gzip decompression. Please use an updated browser.');
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    }
    return new TextDecoder('utf-8').decode(bytes);
  }
  try {
    const [css, js] = await Promise.all([readAsset('styles.css.gz'), readAsset('app.js.gz')]);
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