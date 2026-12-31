// Lancering · Nytår · torsdag 31. december 2026
PICS = [
  {
    theme: 'Nytår',
    title: { da: 'Fyrværkeri over byen', en: 'Fireworks over the city', de: 'Feuerwerk über der Stadt', fr: 'Feu d’artifice sur la ville', es: 'Fuegos artificiales sobre la ciudad', pt: 'Fogos sobre a cidade', sv: 'Fyrverkeri över staden', nb: 'Fyrverkeri over byen', ja: '街の花火', ko: '도시 위 불꽃놀이' },
    draw() {
      const G = canvasGrid(48, 48, '#1b1f4b');
      G.fn((x, y, X, Y) => Y > 22, '#262b63');
      const burst = (cx, cy, r, c1, c2) => {
        for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; gline(G, cx + Math.cos(a) * 2, cy + Math.sin(a) * 2, cx + Math.cos(a) * r, cy + Math.sin(a) * r, k % 2 ? c1 : c2, 0.5); }
        G.ell(cx, cy, 1.3, '#fff3b0');
      };
      burst(13, 11, 8, '#ff6b8b', '#ffd166');
      burst(34, 9, 7, '#7bdff2', '#b8f2e6');
      burst(26, 21, 5, '#c77dff', '#ffd166');
      const R = rng(7);
      for (let i = 0; i < 10; i++) G.set(R() * 48, R() * 26, '#ffffff');
      // byen
      [[0, 34, 7], [7, 29, 6], [13, 36, 5], [18, 31, 7], [25, 27, 6], [31, 33, 6], [37, 30, 5], [42, 35, 6]].forEach(([x, y, w]) => {
        G.rect(x, y, x + w - 1, 47, '#14163a');
        for (let wy = y + 2; wy < 46; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if ((wx * 7 + wy * 3) % 5 < 2) G.set(wx, wy, '#ffd166');
      });
      return G;
    }
  },
  {
    theme: 'Nytår',
    title: { da: 'Kat med festhat', en: 'Cat in a party hat', de: 'Katze mit Partyhut', fr: 'Chat au chapeau de fête', es: 'Gato con gorro de fiesta', pt: 'Gato de chapéu de festa', sv: 'Katt med partyhatt', nb: 'Katt med festhatt', ja: 'パーティーぼうしのネコ', ko: '고깔모자 쓴 고양이' },
    draw() {
      const G = pastelBg(48, 48, '#fff1e6', '#ffd9c2', 'dots');
      const R = rng(12);
      const cols = ['#ff6b8b', '#4cc9f0', '#ffd166', '#90be6d'];
      for (let i = 0; i < 22; i++) { const x = R() * 48, y = R() * 48; G.rect(Math.floor(x), Math.floor(y), Math.floor(x) + 1, Math.floor(y), cols[i % 4]); }
      G.poly([[11, 21], [12, 9], [20, 16]], '#f4a261'); G.poly([[37, 21], [36, 9], [28, 16]], '#f4a261');
      G.poly([[13, 18], [13.5, 12], [18, 15.5]], '#ffc2d1'); G.poly([[35, 18], [34.5, 12], [30, 15.5]], '#ffc2d1');
      const body = (x, y) => ((x - 24) / 14) ** 2 + ((y - 29) / 12) ** 2 <= 1;
      blobFill(G, body, '#f4a261', { sh: '#e08e45', ol: '#8a4b1f' });
      G.fn((x, y, X, Y) => body(x, y) && Y < 22 && (X === 22 || X === 24 || X === 26), '#e08e45');
      G.ell(24, 34, 7, 4.5, '#fde2c4');
      kface(G, 24, 28, 1, { eyes: 'happy', mouth: 'cat', gap: 5, my: 3.2 });
      G.set(24, 30, '#ff8fab'); G.set(23, 30, '#ff8fab');
      // hat
      G.poly([[18, 17], [24, 2], [30, 17]], '#4cc9f0');
      G.fn((x, y, X, Y) => inPoly(x, y, [[18, 17], [24, 2], [30, 17]]) && (Y % 5 === 0 || Y % 5 === 1), '#ffd166');
      G.ell(24, 2.5, 2, '#ff6b8b');
      return G;
    }
  },
  {
    theme: 'Nytår',
    paid: true,
    title: { da: 'Kransekage', en: 'Ring tower cake', de: 'Kranzkuchen', fr: 'Gâteau en couronnes', es: 'Torre de anillos de mazapán', pt: 'Torre de anéis de marzipã', sv: 'Kransekaka', nb: 'Kransekake', ja: 'リングタワーケーキ', ko: '링 타워 케이크' },
    draw() {
      const G = pastelBg(48, 48, '#eef4ff', '#dbe6fb', 'stars');
      G.ell(24, 43, 17, 2.6, '#c5d0e6'); G.ell(24, 42, 16, 2.2, '#ffffff');
      for (let i = 0; i < 9; i++) {
        const y = 40 - i * 3.6, w = 15 - i * 1.5;
        G.ell(24, y, w, 2, '#c98a4b');
        G.ell(24, y - 0.6, w, 1.5, '#e0a96d');
        for (let k = -Math.floor(w); k <= Math.floor(w); k += 3) {
          const yy = y - 1.2 + Math.abs(Math.sin(k * 1.7)) * 1.4;
          G.set(24 + k, yy, '#ffffff'); G.set(24 + k, yy + 1, '#ffffff');
        }
      }
      // flag og knald
      G.rect(24, 3, 24, 9, '#8a6d55');
      G.poly([[25, 3], [31, 4.5], [25, 6]], '#e63946'); G.rect(25, 4, 26, 4, '#ffffff');
      G.rect(9, 24, 13, 26, '#ffd166'); G.rect(8, 25, 8, 25, '#f4a261'); G.rect(14, 25, 14, 25, '#f4a261');
      G.rect(35, 28, 39, 30, '#4cc9f0'); G.rect(34, 29, 34, 29, '#3a86ff'); G.rect(40, 29, 40, 29, '#3a86ff');
      return G;
    }
  }
];
