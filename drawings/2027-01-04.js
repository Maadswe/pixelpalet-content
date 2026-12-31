// Uge 1 · Vinterdyr · mandag
function snowScene(w, h, sky1, sky2, seed) {
  const G = canvasGrid(w, h, sky1);
  G.fn((x, y, X, Y) => Y > h * 0.45, sky2);
  const R = rng(seed);
  for (let i = 0; i < 14; i++) { const x = R() * w, y = R() * h * 0.6; G.set(x, y, '#ffffff'); }
  G.fn((x, y) => y > h * 0.78 + Math.sin(x / 5) * 1.2, '#f4f8ff');
  G.fn((x, y) => y > h * 0.9 + Math.sin(x / 3 + 1) * 0.8, '#dbe7f6');
  return G;
}

PICS = [
  {
    theme: 'Vinterdyr',
    title: { da: 'Isbjørneunge', en: 'Polar bear cub', de: 'Eisbärbaby', fr: 'Bébé ours polaire', es: 'Osezno polar', pt: 'Filhote de urso-polar', sv: 'Isbjörnsunge', nb: 'Isbjørnunge', ja: 'シロクマの赤ちゃん', ko: '아기 북극곰' },
    draw() {
      const G = snowScene(48, 48, '#bfe3ff', '#d6eeff', 11);
      const body = (x, y) => ((x - 24) / 14) ** 2 + ((y - 31) / 11) ** 2 <= 1;
      G.ell(14, 19, 4.2, '#ffffff'); G.ell(34, 19, 4.2, '#ffffff');
      G.ell(14, 19, 2.2, '#ffd6e0'); G.ell(34, 19, 2.2, '#ffd6e0');
      blobFill(G, body, '#ffffff', { sh: '#e3ecf7', ol: '#8aa4c4' });
      G.ell(24, 34, 4.6, 3.4, '#f1f5fb');
      G.ell(24, 32.4, 1.6, 1.1, '#3b2a33');
      kface(G, 24, 28, 1, { gap: 5, mouth: 'w', my: 6 });
      G.ell(15, 41, 3.4, 2.2, '#ffffff'); G.ell(33, 41, 3.4, 2.2, '#ffffff');
      G.set(14, 41, '#8aa4c4'); G.set(16, 41, '#8aa4c4'); G.set(32, 41, '#8aa4c4'); G.set(34, 41, '#8aa4c4');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    title: { da: 'Pingvin med hue', en: 'Penguin in a hat', de: 'Pinguin mit Mütze', fr: 'Pingouin au bonnet', es: 'Pingüino con gorro', pt: 'Pinguim de gorro', sv: 'Pingvin med mössa', nb: 'Pingvin med lue', ja: 'ぼうしのペンギン', ko: '모자 쓴 펭귄' },
    draw() {
      const G = snowScene(48, 48, '#c9f0e6', '#def7f0', 23);
      const body = (x, y) => ((x - 24) / 12) ** 2 + ((y - 29) / 14) ** 2 <= 1;
      blobFill(G, body, '#2f3e5c', { sh: '#243049', ol: '#18202f' });
      G.fn((x, y) => ((x - 24) / 8.2) ** 2 + ((y - 32) / 10) ** 2 <= 1, '#ffffff');
      G.fn((x, y) => ((x - 24) / 6.8) ** 2 + ((y - 24) / 5.2) ** 2 <= 1, '#ffffff');
      kface(G, 24, 23.5, 0.9, { gap: 3.6, mouth: 'flat', blush: '#ffb3c6', my: 4 });
      G.poly([[22.4, 25.6], [25.6, 25.6], [24, 28]], '#ffb703');
      // hue
      G.fn((x, y) => y < 17 && ((x - 24) / 10) ** 2 + ((y - 17) / 9) ** 2 <= 1, '#e63946');
      G.rect(14, 16, 33, 18, '#f1faee');
      G.fn((x, y, X, Y) => Y >= 16 && Y <= 18 && X >= 14 && X <= 33 && (X + Y) % 3 === 0, '#a8dadc');
      G.ell(24, 6.5, 2.6, '#f1faee');
      G.ell(13, 30, 2.6, 6, '#2f3e5c'); G.ell(35, 30, 2.6, 6, '#2f3e5c');
      G.ell(19, 43, 3, 1.4, '#ffb703'); G.ell(29, 43, 3, 1.4, '#ffb703');
      return G;
    }
  },
  {
    theme: 'Vinterdyr',
    paid: true,
    title: { da: 'Sæl på isflage', en: 'Seal on an ice floe', de: 'Robbe auf der Eisscholle', fr: 'Phoque sur la banquise', es: 'Foca en un témpano', pt: 'Foca no bloco de gelo', sv: 'Säl på isflak', nb: 'Sel på isflak', ja: '流氷のアザラシ', ko: '얼음 위 물범' },
    draw() {
      const G = canvasGrid(48, 48, '#a9def9');
      G.fn((x, y) => y > 30 + Math.sin(x / 4) * 0.8, '#4ea8de');
      G.fn((x, y, X, Y) => Y > 33 && (X * 3 + Y * 5) % 11 === 0, '#7cc6ee');
      G.poly([[5, 34], [10, 28], [38, 27], [44, 33], [40, 38], [9, 38]], '#f4f8ff');
      G.poly([[9, 38], [40, 38], [44, 33], [44, 36], [40, 41], [10, 41]], '#c7dcf0');
      const body = (x, y) => ((x - 23) / 13) ** 2 + ((y - 24) / 7) ** 2 <= 1 || ((x - 31) / 6.5) ** 2 + ((y - 20) / 6.5) ** 2 <= 1;
      blobFill(G, body, '#dfe7ef', { sh: '#c4d0dc', ol: '#7d8ea3' });
      G.fn((x, y, X, Y) => body(x, y) && (X * 7 + Y * 3) % 13 === 0 && X < 28, '#c4d0dc');
      kface(G, 31, 19, 0.9, { gap: 3.2, eyes: 'big', mouth: 'w', my: 3.6 });
      G.set(27, 22, '#7d8ea3'); G.set(26, 22, '#7d8ea3'); G.set(35, 22, '#7d8ea3'); G.set(36, 22, '#7d8ea3');
      rotEll(G, 11, 27, 4.4, 1.8, -0.5, '#c4d0dc');
      G.ell(8, 8, 4, '#fff3b0');
      return G;
    }
  }
];
