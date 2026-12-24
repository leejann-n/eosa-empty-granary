/* '하늘 천' 글씨: 붓 자국을 다각형으로 그린다 */
const HAND = {
  h: {
    w: 1,
    l1: [
      [52, 62],
      [100, 54],
      [150, 46],
    ],
    l2: [
      [34, 100],
      [100, 92],
      [168, 84],
    ],
    a: [
      [101, 54],
      [94, 110],
      [34, 166],
    ],
    b: [
      [98, 96],
      [126, 148],
      [164, 164],
      [186, 138],
    ],
  },
  h2: {
    w: 0.94,
    l1: [
      [54, 60],
      [100, 53],
      [148, 44],
    ],
    l2: [
      [37, 101],
      [100, 94],
      [166, 85],
    ],
    a: [
      [100, 53],
      [95, 108],
      [38, 167],
    ],
    b: [
      [99, 97],
      [124, 146],
      [162, 165],
      [185, 141],
    ],
  },
  s: {
    w: 1.5,
    l1: [
      [58, 52],
      [100, 52],
      [142, 52],
    ],
    l2: [
      [42, 92],
      [100, 92],
      [158, 92],
    ],
    a: [
      [100, 52],
      [96, 108],
      [50, 152],
    ],
    b: [
      [100, 96],
      [122, 132],
      [150, 150],
    ],
  },
  d: {
    w: 0.6,
    l1: [
      [62, 56],
      [102, 50],
      [136, 58],
    ],
    l2: [
      [30, 96],
      [96, 86],
      [172, 98],
    ],
    a: [
      [102, 50],
      [104, 112],
      [22, 182],
    ],
    b: [
      [102, 94],
      [122, 132],
      [172, 176],
    ],
  },
};
function glyph(id, cls = '') {
  if (id.startsWith('seal-')) return sealSvg(id[5]).replace('<svg', '<svg class="' + cls + '"');
  const h = HAND[id],
    br = (pts, w) => {
      const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], 0))),
        A = [],
        B = [];
      for (let i = 0; i <= 22; i++) {
        const t = i / 22,
          p = c.getPoint(t),
          d = c.getTangent(t),
          q = w * h.w * (0.62 + 0.5 * Math.cos(t * 5.6) ** 2) * (t > 0.8 ? 1 - (t - 0.8) * 4.2 : 1);
        A.push([p.x - d.y * q, p.y + d.x * q]);
        B.unshift([p.x + d.y * q, p.y - d.x * q]);
      }
      return '<path d="M' + [...A, ...B].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z"/>';
    };
  return `<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="하늘 천 글씨"><g fill="#1c1714" stroke="#1c1714" stroke-width="3" stroke-linejoin="round">${br(h.l1, 6) + br(h.l2, 7) + br(h.a, 7) + br(h.b, 8)}</g></svg>`;
}
