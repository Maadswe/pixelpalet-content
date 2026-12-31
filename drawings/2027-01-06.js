// Uge 1 · Vinterdyr · onsdag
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
    title: { da: 'Sneugle', en: 'Snowy owl', de: 'Schnee-Eule', fr: 'Harfang des neiges', es: 'Búho nival', pt: 'Coruja-das-neves', sv: 'Fjälluggla', nb: 'Snøugle', ja: 'シロフクロウ', ko: '흰올빼미' },
    draw() {
      const G = snowScene(48, 48, '#2c3e66', '#3b5283', 5);
      G.ell(38, 8, 4, '#fff3b0'); G.ell(39.5, 7, 3.2, '#2c3e66');
      G.rect(4, 37, 43, 39, '#7a5236'); G.rect(4, 37, 43, 37, '#9c6b47');
      const body = (x, y) => ((x - 24) / 11) ** 2 + ((y - 25) / 13) ** 2 <= 1;
      G.poly([[14, 15], [16, 8], [20, 13]], '#ffffff'); G.poly([[34, 15], [32, 8], [28, 13]], '#ffffff');
      blobFill(G, body, '#ffffff', { sh: '#e1e8f2', ol: '#8a97ad' });
      G.fn((x, y, X, Y) => body(x, y) && Y > 26 && (X + (Y >> 1)) % 4 === 0 && Y % 2 === 0, '#9aa8bf');
      G.ell(19.5, 21, 3.6, '#f6f1e3'); G.ell(28.5, 21, 3.6, '#f6f1e3');
      G.ell(19.5, 21, 2.2, '#ffc93c'); G.ell(28.5, 21, 2.2, '#ffc93c');
      G.ell(19.5, 21, 1.1, '#2b2a33'); G.ell(28.5, 21, 1.1, '#2b2a33');
      G.set(19, 20, '#ffffff'); G.set(28, 20, '#ffffff');
      G.poly([[22.6, 24], [25.4, 24], [24, 27]], '#4a4458');
      G.ell(19, 38, 2.2, 1.3, '#ffc93c'); G.ell(29, 38, 2.2, 1.3, '#ffc93c');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    title: { da: 'Polarræv', en: 'Arctic fox', de: 'Polarfuchs', fr: 'Renard polaire', es: 'Zorro ártico', pt: 'Raposa-do-ártico', sv: 'Fjällräv', nb: 'Fjellrev', ja: 'ホッキョクギツネ', ko: '북극여우' },
    draw() {
      const G = snowScene(48, 48, '#ffd9e6', '#ffe8ef', 17);
      // hale
      G.fn((x, y) => ((x - 36) / 7) ** 2 + ((y - 33) / 5) ** 2 <= 1, '#ffffff');
      G.fn((x, y) => ((x - 36) / 7) ** 2 + ((y - 33) / 5) ** 2 <= 1 && ((x - 36) / 7) ** 2 + ((y - 33) / 5) ** 2 > 0.72, '#c9cfe0');
      const body = (x, y) => ((x - 22) / 10.5) ** 2 + ((y - 33) / 8) ** 2 <= 1;
      blobFill(G, body, '#ffffff', { sh: '#e5e9f2', ol: '#9aa3b8' });
      const head = (x, y) => ((x - 22) / 10) ** 2 + ((y - 21) / 8) ** 2 <= 1 || inPoly(x, y, [[12, 22], [22, 31], [32, 22]]);
      G.poly([[12, 18], [13, 7], [20, 14]], '#ffffff'); G.poly([[32, 18], [31, 7], [24, 14]], '#ffffff');
      G.poly([[14, 15], [14.5, 10], [18, 13.5]], '#ffc2d1'); G.poly([[30, 15], [29.5, 10], [26, 13.5]], '#ffc2d1');
      blobFill(G, head, '#ffffff', { sh: '#e5e9f2', ol: '#9aa3b8' });
      kface(G, 22, 21, 0.9, { eyes: 'happy', gap: 4.2, mouth: 'v', my: 5.6 });
      G.ell(22.5, 25.4, 1.2, 0.9, '#3b2a33');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    paid: true,
    title: { da: 'Rensdyr i sneen', en: 'Reindeer in the snow', de: 'Rentier im Schnee', fr: 'Renne dans la neige', es: 'Reno en la nieve', pt: 'Rena na neve', sv: 'Ren i snön', nb: 'Reinsdyr i snøen', ja: '雪のトナカイ', ko: '눈 속의 순록' },
    draw() {
      const G = snowScene(48, 48, '#a7c7e7', '#c3daf0', 29);
      G.poly([[0, 30], [8, 20], [15, 30]], '#5b8c6e'); G.poly([[2, 26], [8, 16], [14, 26]], '#6fa383');
      G.poly([[36, 30], [42, 22], [48, 30]], '#5b8c6e');
      const body = (x, y) => ((x - 26) / 11) ** 2 + ((y - 32) / 6.5) ** 2 <= 1;
      G.rect(18, 34, 20, 42, '#8b5e3c'); G.rect(31, 34, 33, 42, '#8b5e3c');
      G.rect(18, 41, 20, 42, '#4a3426'); G.rect(31, 41, 33, 42, '#4a3426');
      blobFill(G, body, '#a8744f', { sh: '#8b5e3c', ol: '#5a3d2a' });
      G.ell(26, 34, 6, 2.4, '#e9d5bd');
      // hals og hoved
      G.poly([[14, 30], [18, 22], [22, 24], [20, 31]], '#a8744f');
      const head = (x, y) => ((x - 15) / 6) ** 2 + ((y - 19) / 5) ** 2 <= 1;
      blobFill(G, head, '#a8744f', { sh: '#8b5e3c', ol: '#5a3d2a' });
      // gevir
      gline(G, 12, 15, 9, 7, '#6b4a33', 0.6); gline(G, 10.5, 11, 6, 9, '#6b4a33', 0.6);
      gline(G, 18, 15, 21, 7, '#6b4a33', 0.6); gline(G, 19.5, 11, 24, 9, '#6b4a33', 0.6);
      kface(G, 15, 18.5, 0.7, { gap: 3, mouth: 'flat', my: 4 });
      G.ell(15, 22, 1.4, 1, '#3b2a33');
      // halstørklæde
      G.rect(15, 24, 22, 26, '#2a9d8f'); G.rect(20, 26, 22, 30, '#2a9d8f');
      return G;
    }
  }
];
