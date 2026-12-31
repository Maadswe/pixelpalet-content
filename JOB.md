# Ugentlig opgave: nye tegninger til Pixelpalet

Denne fil er opskriften, som den planlagte opgave følger hver søndag.
Appen henter `v1/feed.json` fra `https://maadswe.github.io/pixelpalet-content/v1/feed.json`.
Billederne vises i appen fra deres udgivelsesdato (mandag, onsdag og fredag).

## 1. Find ugen
- Læs `plan/2027.json`. Find den uge, hvis `monday` er den kommende mandag.
- Ugen har et `theme` og en liste `ideas`. Vælg 9 idéer (3 pr. dag) og spred dem, så de tre billeder på én dag er forskellige (fx et dyr, en ting og en scene).
- Kig i `drawings/` på de seneste uger, så du ikke gentager et motiv.

## 2. Tegn
- Lav tre filer: `drawings/<mandag>.js`, `drawings/<onsdag>.js`, `drawings/<fredag>.js`. Kopiér stilen fra `drawings/2027-01-04.js`.
- Hver fil sætter `PICS = [a, b, c]`. Den tredje har `paid: true`, de to første er gratis.
- Hver tegning har `theme`, `title` på alle 10 sprog (`da en de fr es pt sv nb ja ko`) og `draw()`, der returnerer et `canvasGrid`.
- Størrelse: 48×48 (store motiver må være 64×64). 8–20 farver. Ingen farve med under 2 felter.
- Brug motorens hjælpere: `canvasGrid`, `G.fn/rect/ell/poly/set`, `gline`, `rotEll`, `blobFill`, `kface`, `pastelBg`, `dotsBg`, `mix`, `heartPts`, `starPts`, `plate`, `rng`.
- Stil: søde, runde former, tydelig kontur, en rolig baggrund, et klart motiv i midten. Det betalte billede må gerne være lidt mere detaljeret.

### Regler (vigtige)
- Ingen kendte figurer, maskotter, film-, tegneserie- eller spilfigurer, logoer, varemærker eller kendte personer. Heller ikke noget, der ligner dem (fx en gul mus med røde kinder, en blå pindsvin, en snemand med fletninger og gulerodsnæse fra en kendt film).
- Ingen tekst eller bogstaver i billederne.
- Intet uhyggeligt, voldeligt eller upassende for børn.
- Titler må ikke nævne priser eller "gratis".

## 3. Tjek
- `node tools/build.js` skal sige OK. Ret fejl, til den gør.
- `python3 tools/sheet.py <mandag> <fredag> /tmp/uge.png` og kig på arket. Ret tegninger, der er grimme, uklare eller minder om kendte figurer. Kør igen.

## 4. Udgiv
- `git add drawings v1 && git commit -m "Uge N: <tema>" && git push`.
- Tjek efter et par minutter, at `https://maadswe.github.io/pixelpalet-content/v1/feed.json` indeholder de nye id'er.

## 5. Instagram-filer
- For hver af de tre dage: `python3 tools/reel.py <dato> instagram/<dato>.mp4`.
- Skriv `instagram/<dato>.txt` med opslagets tekst på engelsk (kontoen @pixelpaletapp skriver på engelsk): 2–3 korte linjer + 8–12 hashtags. Eksempel:
  `Three new winter friends just landed in Pixelpalet ❄️ Polar bear cub, penguin in a hat and a seal on an ice floe. Which one would you color first?`
  `New pictures every Monday, Wednesday & Friday. Free on the App Store.`
  `#pixelpalet #colorbynumber #pixelart #coloring #coloringapp #relaxing #cozy #kawaii #winter #cuteanimals`
- Nævn ikke priser.
- `git add instagram && git commit && git push` sammen med resten.
- Selve opslagene laves af en anden planlagt opgave på Mac'en (man/ons/fre kl. 17), som henter filerne herfra.

## 6. Rapport
- Skriv kort, hvad der blev lavet (tema, 9 titler, links), og læg kontaktarket ved.
- Gik noget galt (build-fejl, push afvist, Buffer ikke forbundet), så skriv præcis hvad, og stop dér.
