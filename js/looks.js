/* Castle Cascade — cosmetic looks sold in the shop for coins: backgrounds,
 * board styles, piece skins and match effects. Data only, plus applying a
 * background (CSS variables on <html>). app.js owns buying and equipping,
 * board.js draws boards and effects, art.js draws piece skins. */
(function (root) {
  'use strict';

  const svg = (s) => 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';

  // Castle towers along the bottom of the sky, with lit windows.
  function castle(fill, lights) {
    const wall = (x0, x1, y) => {
      let d = 'M' + x0 + ' 100V' + y;
      for (let x = x0; x < x1; x += 20) d += 'h10v-7h10v7';
      return d + 'V100Z';
    };
    const d = [
      wall(60, 180, 66), wall(220, 340, 66),
      'M28 100V44l18-28 18 28V100Z', 'M336 100V44l18-28 18 28V100Z',
      'M166 100V38l34-32 34 32V100Z',
      'M0 100V94Q100 86 200 92T400 90V100Z',
    ].join('');
    const win = '<g fill="' + lights + '"><rect x="41" y="54" width="10" height="14" rx="5"/><rect x="349" y="54" width="10" height="14" rx="5"/>' +
      '<rect x="193" y="48" width="14" height="18" rx="7"/><rect x="110" y="76" width="8" height="12" rx="4"/><rect x="282" y="76" width="8" height="12" rx="4"/></g>';
    return svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100"><path fill="' + fill + '" d="' + d + '"/>' + win + '</svg>') +
      ' center bottom / 100% auto no-repeat';
  }
  const stars = (c) => [
    'radial-gradient(1.5px 1.5px at 12% 18%, ' + c + ' 50%, transparent 51%)',
    'radial-gradient(1px 1px at 72% 9%, ' + c + ' 50%, transparent 51%)',
    'radial-gradient(1.5px 1.5px at 88% 32%, ' + c + ' 50%, transparent 51%)',
    'radial-gradient(1px 1px at 33% 41%, ' + c + ' 50%, transparent 51%)',
    'radial-gradient(1px 1px at 55% 24%, ' + c + ' 50%, transparent 51%)',
  ];

  // Backgrounds set these CSS variables: --sky (the page background), the
  // dark base colour, glass panels, and the intro screen's sky and castle.
  const BG = [
    {
      id: 'sunset', name: 'Sunset Sky', price: 0,
      vars: {
        '--sky': [
          castle('#4a1f4f', '#ffcf6b'),
          'radial-gradient(75% 22% at 50% 88%, rgba(255,240,180,.95) 0%, rgba(255,184,112,.55) 40%, rgba(255,140,120,0) 75%)',
          'linear-gradient(180deg, #4b2a7a 0%, #7e3a8a 24%, #c4558c 46%, #ff8a6e 68%, #ffb36b 82%, #d8648a 92%, #4a1f4f 100%)',
        ].join(', '),
        '--night': '#3e1f5c', '--night-hi': '#7e3a8a', '--sky-glow': '#ffad6b', '--glass': 'rgba(62, 22, 74, .5)',
        '--intro-bg': 'radial-gradient(80% 26% at 50% 80%, rgba(255,240,180,.95) 0%, rgba(255,184,112,.5) 45%, rgba(255,140,120,0) 80%), ' +
          'linear-gradient(180deg, #4b2a7a 0%, #8a3f8c 30%, #d65f8a 55%, #ff9a6b 78%, #ffc070 92%)',
        '--castle-a': '#8a4a86', '--castle-b': '#3e1f5c', '--hill': '#4a1f4f',
      },
    },
    {
      id: 'night', name: 'Starry Night', price: 0,
      vars: {
        '--sky': stars('rgba(255,255,255,.7)').concat('radial-gradient(120% 70% at 50% 0%, #4b4fc4 0%, #2d3391 38%, #12153f 100%)').join(', '),
        '--night': '#12153f', '--night-hi': '#2d3391', '--sky-glow': '#4b4fc4', '--glass': 'rgba(10, 12, 48, .55)',
        '--intro-bg': 'radial-gradient(90% 60% at 50% 36%, #5a4fd6 0%, #2d3391 45%, #12153f 100%)',
        '--castle-a': '#43308a', '--castle-b': '#170f40', '--hill': '#1c1550',
      },
    },
    {
      id: 'garden', name: 'Enchanted Garden', price: 1500,
      vars: {
        '--sky': [
          castle('#2a5a30', '#fff1a8'),
          'radial-gradient(90% 30% at 15% 100%, #3f8f3a 0 58%, transparent 60%)',
          'radial-gradient(90% 32% at 90% 100%, #4c9e44 0 58%, transparent 60%)',
          'linear-gradient(180deg, #2f7fb8 0%, #5cb3d6 35%, #8fd0b4 62%, #4c9e5a 84%, #1f4d2b 100%)',
        ].join(', '),
        '--night': '#1f4d2b', '--night-hi': '#2f7fb8', '--sky-glow': '#8fd0b4', '--glass': 'rgba(12, 44, 34, .55)',
        '--intro-bg': 'radial-gradient(90% 60% at 50% 40%, #c8f0d0 0%, #5cb3d6 35%, #2f7f5a 70%, #1f4d2b 100%)',
        '--castle-a': '#3f7f48', '--castle-b': '#1f4d2b', '--hill': '#2a5a30',
      },
    },
    {
      id: 'hall', name: 'Castle Hall', price: 2500,
      vars: {
        '--sky': [
          'radial-gradient(34% 22% at 10% 30%, rgba(255,170,70,.5), transparent 70%)',
          'radial-gradient(34% 22% at 90% 30%, rgba(255,170,70,.5), transparent 70%)',
          'linear-gradient(90deg, transparent 6%, #9b2335 6% 13%, transparent 13% 87%, #9b2335 87% 94%, transparent 94%) top / 100% 34% no-repeat',
          'repeating-linear-gradient(0deg, rgba(0,0,0,.2) 0 2px, transparent 2px 38px)',
          'repeating-linear-gradient(90deg, rgba(0,0,0,.12) 0 2px, transparent 2px 76px)',
          'linear-gradient(180deg, #5e4a55 0%, #44343e 55%, #241a22 100%)',
        ].join(', '),
        '--night': '#241a22', '--night-hi': '#5e4a55', '--sky-glow': '#ffaa46', '--glass': 'rgba(30, 16, 22, .6)',
        '--intro-bg': 'radial-gradient(90% 60% at 50% 40%, #ffc070 0%, #a0603a 30%, #44343e 65%, #241a22 100%)',
        '--castle-a': '#6a5560', '--castle-b': '#2a1f26', '--hill': '#1c1418',
      },
    },
    {
      id: 'royal', name: 'Royal Velvet', price: 3500,
      vars: {
        '--sky': [castle('#1a0630', '#ffd659')].concat(stars('rgba(255,214,89,.9)'),
          'radial-gradient(120% 70% at 50% 0%, #c070ff 0%, #6a24a8 40%, #2a0a48 100%)').join(', '),
        '--night': '#2a0a48', '--night-hi': '#6a24a8', '--sky-glow': '#c070ff', '--glass': 'rgba(36, 8, 60, .55)',
        '--intro-bg': 'radial-gradient(90% 60% at 50% 38%, #e0a0ff 0%, #8a3cc4 32%, #4a1478 65%, #2a0a48 100%)',
        '--castle-a': '#5a2a8a', '--castle-b': '#200838', '--hill': '#1a0630',
      },
    },
  ];

  // Board styles: outer rim, frame, and the two alternating tile colours.
  const BOARD = [
    { id: 'classic', name: 'Classic', price: 0, rim: 'rgba(255,214,120,0.75)', frame: '#121741', a: '#2b3277', b: '#353d8c' },
    { id: 'oak', name: 'Oak', price: 1500, rim: '#e8b072', frame: '#3b2414', a: '#6b4226', b: '#7a4d2d' },
    { id: 'ice', name: 'Ice', price: 2000, rim: '#d6f3ff', frame: '#123a55', a: '#2a6488', b: '#327399' },
    { id: 'marble', name: 'Marble', price: 3000, rim: '#f4f1ea', frame: '#3e3b48', a: '#7d7a8c', b: '#8b889a' },
    { id: 'velvet', name: 'Royal Velvet', price: 4000, rim: '#ffd659', frame: '#2a0716', a: '#5a1530', b: '#681c3a' },
  ];

  const SKIN = [
    { id: 'classic', name: 'Gems', price: 0 },
    { id: 'candy', name: 'Candy', price: 3000 },
    { id: 'crystal', name: 'Crystal', price: 4000 },
    { id: 'fruit', name: 'Fruit', price: 6000 },
  ];

  const FX = [
    { id: 'classic', name: 'Gem Chips', price: 0 },
    { id: 'sparkle', name: 'Sparkles', price: 800 },
    { id: 'bubbles', name: 'Bubbles', price: 1200 },
    { id: 'petals', name: 'Petals', price: 1500 },
    { id: 'embers', name: 'Embers', price: 2000 },
  ];

  const LOOKS = { bg: BG, board: BOARD, skin: SKIN, fx: FX };
  const TYPES = ['bg', 'board', 'skin', 'fx'];
  // The first item of each type is free and equipped by default.
  const DEFAULTS = { bg: BG[0].id, board: BOARD[0].id, skin: SKIN[0].id, fx: FX[0].id };

  const find = (type, id) => LOOKS[type].find((x) => x.id === id) || LOOKS[type][0];

  function applyBackground(id) {
    const b = find('bg', id), st = root.document.documentElement.style;
    for (const k in b.vars) st.setProperty(k, b.vars[k]);
  }

  root.CCLooks = { LOOKS, TYPES, DEFAULTS, find, applyBackground };
})(window);
