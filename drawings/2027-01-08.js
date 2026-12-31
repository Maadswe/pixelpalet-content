// Uge 1 · Vinterdyr · fredag
function snowScene(w, h, sky1, sky2, seed) {
  const G = canvasGrid(w, h, sky1);
  G.fn((x, y, X, Y) => Y > h * 0.45, sky2);
  const R = rng(seed);
  for (let i = 0; i < 14; i++) G.set(R() * w, R() * h * 0.6, '#ffffff');
  G.fn((x, y) => y > h * 0.8 + Math.sin(x / 5) * 1.2, '#f4f8ff');
  G.fn((x, y) => y > h * 0.91 + Math.sin(x / 3 + 1) * 0.8, '#dbe7f6');
  return G;
}

PICS = [
  {
    theme: 'Vinterdyr',
    title: { da: 'Snehare', en: 'Snow hare', de: 'Schneehase', fr: 'Lièvre des neiges', es: 'Liebre de nieve', pt: 'Lebre-das-neves', sv: 'Snöhare', nb: 'Snøhare', ja: 'ユキウサギ', ko: '눈토끼' },
    draw() {
      const G = snowScene(48, 48, '#d4f0ff', '#e6f6ff', 41);
      rotEll(G, 18, 12, 3.4, 9, -0.2, '#ffffff'); rotEll(G, 29, 12, 3.4, 9, 0.2, '#ffffff');
      rotEll(G, 18, 12, 1.6, 6.5, -0.2, '#ffc2d1'); rotEll(G, 29, 12, 1.6, 6.5, 0.2, '#ffc2d1');
      const body = (x, y) => ((x - 24) / 12) ** 2 + ((y - 31) / 10) ** 2 <= 1 || ((x - 24) / 9) ** 2 + ((y - 22) / 7) ** 2 <= 1;
      blobFill(G, body, '#ffffff', { sh: '#e3eaf3', ol: '#97a5bb' });
      kface(G, 24, 22, 0.9, { gap: 4, mouth: 'cat', my: 3.4 });
      G.ell(36, 34, 3, '#ffffff'); G.set(38, 33, '#97a5bb'); G.set(38, 35, '#97a5bb');
      G.ell(18, 40, 3.2, 1.6, '#f4f8ff'); G.ell(30, 40, 3.2, 1.6, '#f4f8ff');
      G.set(17, 40, '#97a5bb'); G.set(19, 40, '#97a5bb'); G.set(29, 40, '#97a5bb'); G.set(31, 40, '#97a5bb');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    title: { da: 'Mejse på gren', en: 'Tit on a branch', de: 'Meise auf dem Ast', fr: 'Mésange sur une branche', es: 'Herrerillo en una rama', pt: 'Chapim no galho', sv: 'Mes på gren', nb: 'Meis på grein', ja: '枝の上のシジュウカラ', ko: '나뭇가지 위 박새' },
    draw() {
      const G = canvasGrid(48, 48, '#e8f4fd');
      dotsBg(G, '#d3e8f8', 8, 2);
      gline(G, 2, 36, 46, 30, '#7a5236', 1.4);
      gline(G, 30, 32, 38, 24, '#7a5236', 0.8);
      G.fn((x, y) => y < 33.5 - (x - 2) * 6 / 44 && y > 31.6 - (x - 2) * 6 / 44 - 1.6, '#ffffff');
      G.ell(37, 24, 2.4, 1.2, '#ffffff'); G.ell(39, 23, 1.6, 1, '#ffffff');
      const body = (x, y) => ((x - 22) / 9) ** 2 + ((y - 24) / 8.5) ** 2 <= 1;
      G.poly([[12, 26], [5, 31], [8, 26]], '#3d6fa6');
      blobFill(G, body, '#ffd23f', { sh: '#f2b632', ol: '#7a5b1f' });
      G.fn((x, y) => body(x, y) && y < 22 && x > 14, '#3d6fa6');
      G.fn((x, y) => ((x - 24) / 5.5) ** 2 + ((y - 20.5) / 3.6) ** 2 <= 1, '#ffffff');
      G.ell(24.5, 20.5, 1, 1.3, '#2b2a33'); G.set(24, 20, '#ffffff');
      G.poly([[29, 20], [32.5, 21], [29, 22]], '#2b2a33');
      G.rect(22, 25, 23, 30, '#2b2a33');
      G.fn((x, y) => ((x - 17) / 5) ** 2 + ((y - 26) / 3.2) ** 2 <= 1, '#4a8fc4');
      G.set(20, 32, '#7a5236'); G.set(24, 32, '#7a5236');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    paid: true,
    title: { da: 'Hvalros', en: 'Walrus', de: 'Walross', fr: 'Morse', es: 'Morsa', pt: 'Morsa', sv: 'Valross', nb: 'Hvalross', ja: 'セイウチ', ko: '바다코끼리' },
    draw() {
      const G = canvasGrid(48, 48, '#b8e0f6');
      G.fn((x, y) => y > 32 + Math.sin(x / 4) * 0.8, '#3f8fc9');
      G.fn((x, y, X, Y) => Y > 35 && (X * 5 + Y * 3) % 13 === 0, '#6fb0dd');
      G.poly([[3, 35], [8, 30], [42, 30], [46, 35], [42, 40], [7, 40]], '#f4f8ff');
      G.poly([[7, 40], [42, 40], [46, 35], [46, 37], [42, 42], [8, 42]], '#c7dcf0');
      const body = (x, y) => ((x - 24) / 14) ** 2 + ((y - 26) / 10) ** 2 <= 1;
      blobFill(G, body, '#b07d62', { sh: '#966650', ol: '#5e3f30' });
      G.ell(24, 25, 6.5, 4.2, '#c99780');
      kface(G, 24, 20, 0.9, { gap: 4.6, eyes: 'happy', mouth: 'flat', my: 30, blush: false });
      G.ell(21, 25, 3, 2.4, '#d9b29c'); G.ell(27, 25, 3, 2.4, '#d9b29c');
      G.ell(24, 22.6, 1.6, 1.1, '#3b2a33');
      G.rect(20, 27, 21, 33, '#fffaf0'); G.rect(27, 27, 28, 33, '#fffaf0');
      G.set(20, 33, '#e3dccd'); G.set(28, 33, '#e3dccd');
      G.ell(13, 32, 4, 2, '#966650'); G.ell(35, 32, 4, 2, '#966650');
      G.ell(39, 8, 4.5, '#fff3b0');
      return G;
    }
  }
];
