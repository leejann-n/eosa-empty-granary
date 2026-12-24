const WHO = [
  {
    n: '최도윤',
    job: '글 읽는 선비',
    home: [-6.5, -4],
    coat: 1,
    top: '#dff0ee',
    git: '#dff0ee',
    belt: '#2f8c77',
    hat: 'gat',
    style: 'up',
    bead: '#d98a3d',
    wide: 1,
    fan: 1,
    shoe: '#2b2b33',
    motif: '#a9cfca',
    spots: [
      [-14.2, 3.4],
      [-3.5, 3],
      [-6.3, -3.8],
    ],
    say: [
      '연못에 달이 뜨면 시 한 수가 절로 나온다오.',
      '과거 시험이 코앞인데, 꽃이 자꾸 말을 거는구려.',
      '갓은 바람 부는 날이 제일 곤란하지요.',
    ],
    bad: ['글이 눈에 들어오질 않소. 이웃 굴뚝에 연기가 없으니.', '책을 팔아서라도 쌀을 구해 보겠소.'],
  },
  {
    n: '봉선',
    job: '주막 주인',
    home: [-4, 7],
    top: '#ffd977',
    git: '#c8402f',
    goreum: '#c8402f',
    skirt: '#d9503f',
    skirt2: '#b93b30',
    apron: 1,
    style: 'bun',
    lash: 1,
    cuff: '#c8402f',
    band: '#fffaf0',
    basket: 1,
    spots: [
      [-3.2, 5.2],
      [-4.3, 2.6],
      [2.6, -3],
    ],
    say: [
      '국밥 한 그릇 하고 가요! 김치는 덤이에요.',
      '보부상 만복이가 오면 온 동네 소문이 한 상이지.',
      '장독 뚜껑 열어 둬야 하는데, 비는 안 오겠죠?',
    ],
    bad: ['오늘은 죽이에요. 멀건 죽이라도 같이 먹어야지.', '외상 장부는 태워 버렸어요. 이런 해에 무슨 외상이야.'],
  },
  {
    n: '돌쇠',
    job: '농부',
    home: [4.5, 4.2],
    top: '#f3ead4',
    git: '#e3d4b0',
    pants: '#e9dcc0',
    hat: 'straw',
    style: 'up',
    band: '#fff',
    skin: '#eab48a',
    nose: '#d99568',
    hoe: 1,
    freckle: 1,
    vest: '#7c9a6a',
    spots: [
      [3.4, 6],
      [3.3, 10],
      [10.8, 4.4],
      [15.5, 4.4],
    ],
    say: ['벼는 발소리 듣고 큰다잖아요. 하루 세 번은 봐야죠.', '올해 논물은 딱 좋아요. 개구리도 신났고.', '누렁이가 저보다 부지런해요.'],
    bad: ['논바닥이 갈라졌어요. 씨나락만은 지켜야 하는데.', '하늘만 쳐다본 지 벌써 두 달이에요.'],
  },
  {
    n: '한 훈장',
    job: '서당 훈장',
    home: [-9, -3.8],
    coat: 1,
    top: '#f4f1e6',
    git: '#3a3842',
    hem: '#3a3842',
    belt: '#7b5ea7',
    hat: 'scholar',
    style: 'up',
    hair: '#d9d6cf',
    brow: '#f0ede6',
    beard: '#f5f2ea',
    long: 1,
    old: 1,
    cane: 1,
    wide: 1,
    shoe: '#2b2b33',
    skin: '#f6caa4',
    size: 0.97,
    spots: [
      [-7.7, -2.6],
      [-2.6, -3.2],
      [-2.7, 3.9],
    ],
    say: [
      '하늘 천, 땅 지. 개똥이는 오늘도 땅만 보는구나.',
      '내 수염이 짧았을 때 이 느티나무는 묘목이었네.',
      '회초리는 장식일세. 정말이야.',
    ],
    bad: ['배고픈 아이에게 글을 외우라 할 수는 없지.', '내가 어릴 적에도 이런 해가 있었네. 서로 나눠서 버텼지.'],
  },
  {
    n: '연화',
    job: '수놓는 아씨',
    home: [-5.6, -5],
    top: '#fff3f6',
    git: '#e77a9b',
    goreum: '#d6406a',
    cuff: '#5b86c4',
    skirt: '#f4a0b8',
    skirt2: '#e8779a',
    gold: '#ffe9a8',
    style: 'braid',
    lash: 1,
    norigae: 1,
    iris: '#a2583c',
    motif: '#f7c6d3',
    spots: [
      [-3.7, -3.4],
      [-3.8, 13.8],
      [2.2, 3.4],
      [-4.4, 1],
    ],
    say: ['나비를 수놓는데 진짜 나비가 와서 앉았어요.', '연꽃은 아침에 봐야 제일 예뻐요.', '담장 너머 세상은 얼마나 넓을까요?'],
    bad: ['비단실을 곡식과 바꿨어요. 하나도 아깝지 않아요.', '연못 물이 많이 줄었어요. 물고기들은 괜찮을까요?'],
  },
  {
    n: '개똥이',
    job: '동네 꼬마',
    home: [6.5, -5.5],
    top: '#8ec9e0',
    git: '#fff',
    pants: '#fbf7ec',
    vest: '#d6402f',
    rainbow: 1,
    style: 'braid',
    size: 0.72,
    freckle: 1,
    iris: '#7d5a34',
    spots: [
      [-1, 5],
      [2, -1],
      [5, 1],
      [0, -10],
      [-2.5, 17],
    ],
    speed: 1.7,
    say: [
      '저 메뚜기 잡았어요! 보여 줄까요? 앗, 도망갔다.',
      '훈장님 수염은 진짜일까요? 당겨 보고 싶다.',
      '흰둥이랑 달리기하면 맨날 제가 져요.',
    ],
    bad: ['배에서 개구리 소리가 나요.', '분이한테 감자 반쪽 줬어요. 저 형이니까요.'],
  },
  {
    n: '정 사또',
    job: '고을 원님',
    home: [-7, -3.6],
    coat: 1,
    top: '#2f62ad',
    git: '#234c8a',
    badge: 1,
    hat: 'samo',
    style: 'up',
    beard: '#2b1f1c',
    stern: 1,
    wide: 1,
    shoe: '#1b1a20',
    size: 1.05,
    spots: [
      [-3, -2],
      [1.8, 5.2],
      [0.8, -7],
    ],
    say: [
      '에헴. 고을이 평안하니 내 덕이로다. 아니, 백성 덕이지.',
      '관모 날개가 자꾸 문에 걸린단 말이야.',
      '억울한 일이 있으면 언제든 고하라.',
    ],
    bad: ['곳간을 열어라! 문서는 내가 책임지겠다.', '조정에 구휼미를 청하는 장계를 올렸느니라.'],
  },
  {
    n: '만복',
    job: '보부상',
    home: [1.5, 16],
    top: '#d8c39a',
    git: '#8a6a42',
    pants: '#8fa3a0',
    tie: '#c8402f',
    hat: 'peddler',
    style: 'up',
    pack: 1,
    beard: '#33231a',
    skin: '#efbd94',
    spots: [
      [0.6, 12],
      [-1.6, 8.6],
      [3.6, 1.4],
      [12, 0.8],
    ],
    say: [
      '비단, 놋그릇, 소문! 소문은 공짜요.',
      '이 솜뭉치는 멋이 아니라 우리 보부상의 표식이라오.',
      '고개를 넷 넘어왔더니 짚신이 다 해졌수다.',
    ],
    bad: ['옆 고을도 쌀값이 세 배요. 팔 물건이 없소.', '이번엔 비단 말고 보리를 지고 왔수다.'],
  },
  {
    n: '소을',
    job: '의녀',
    home: [11.5, -1],
    top: '#3f9a8c',
    git: '#f4f1e6',
    goreum: '#7b5ea7',
    skirt: '#3a5f96',
    skirt2: '#2c4a7a',
    style: 'bun',
    hat: 'garima',
    lash: 1,
    pin: '#c9d8d0',
    iris: '#5a7a4a',
    spots: [
      [12.4, 2.6],
      [5.3, -0.8],
      [1.8, -4],
    ],
    say: ['쑥은 단오 전에 뜯은 게 약이 좋아요.', '어디 불편한 데 있으면 맥부터 짚어 봅시다.', '한 훈장님은 약이 쓰다고 꼭 투정을 부려요.'],
    bad: ['약보다 밥이 먼저예요. 다들 기운이 없어요.', '물은 꼭 끓여 드세요. 이런 때일수록요.'],
  },
  {
    n: '분이',
    job: '동네 꼬마',
    home: [8, -5],
    top: '#fff0c9',
    git: '#d6402f',
    goreum: '#d6402f',
    rainbow: 1,
    skirt: '#e2574c',
    skirt2: '#d33f3b',
    gold: '#ffe08a',
    style: 'braid',
    hat: 'gulle',
    lash: 1,
    size: 0.68,
    iris: '#8a5a38',
    spots: [
      [1.6, -2],
      [-1.5, 6.2],
      [5.8, 1],
      [-1.6, -6],
    ],
    speed: 1.6,
    say: ['꽃반지 만들어 줄게요. 손 내밀어 봐요!', '개똥이 오빠는 이름이 왜 개똥이예요?', '굴레에 달린 술이 찰랑찰랑해요.'],
    bad: ['엄마가 밤이 되면 배고픈 거 잊어버린대요.', '꽃은 먹으면 안 된대요. 조금만 먹었어요.'],
  },
];
WHO[3].home = [-32, -6];
WHO[3].spots = [
  [-31.6, -5],
  [-33.5, -1.6],
  [-12, 1.5],
  [-2.7, 3.9],
];
WHO[7].home = [-23, 28];
WHO[7].spots = [
  [-21, 27.6],
  [-17.5, 28.6],
  [-1.6, 8.6],
];
WHO[5].spots = [
  [-30, -4.6],
  [-1, 5],
  [2, -1],
  [5, 1],
  [-22, 29],
];
WHO[8].spots = [
  [12.4, 2.6],
  [20, 3.6],
  [1.8, -4],
];
for (const i of [3, 7]) WHO[i].far = 1;
WHO.push(
  {
    n: '덕배',
    job: '뱃사공',
    far: 1,
    home: [3.6, 42],
    top: '#8fa9b5',
    git: '#5f7f8f',
    pants: '#e9dcc0',
    tie: '#5f7f8f',
    style: 'up',
    band: '#fff',
    beard: '#33231a',
    skin: '#d99a6c',
    nose: '#c97f55',
    vest: '#6b4f3a',
    spots: [
      [3.4, 41.4],
      [6.4, 40.2],
      [4.6, 43.6],
    ],
  },
  {
    n: '순덕',
    job: '방앗간 주인',
    far: 1,
    home: [25, 26],
    top: '#f6e9cf',
    git: '#4f8a5b',
    goreum: '#4f8a5b',
    skirt: '#6b9a6a',
    skirt2: '#4f7f55',
    apron: 1,
    style: 'bun',
    lash: 1,
    band: '#e9c27a',
    pin: '#8a5a38',
    skin: '#f0c096',
    freckle: 1,
    spots: [
      [25, 27.6],
      [28, 27],
      [24, 30],
    ],
  },
  {
    n: '박 이방',
    job: '관아 아전',
    home: [-6.3, -4],
    coat: 1,
    top: '#b9c39a',
    git: '#6c7650',
    belt: '#33363a',
    hat: 'clerk',
    style: 'up',
    beard: '#2b1f1c',
    stern: 1,
    shoe: '#2b2b33',
    iris: '#5a5a34',
    spots: [
      [-5, -3.2],
      [2.4, -7.6],
      [-1.2, -7.4],
      [3, -1],
    ],
  },
  {
    n: '칠복',
    job: '고개 너머 아이',
    far: 1,
    home: [36, -11.6],
    top: '#d8cdb4',
    git: '#a59778',
    pants: '#cfc3a6',
    tie: '#8a7a58',
    style: 'braid',
    size: 0.74,
    skin: '#e8b48e',
    blush: '#ff9f8e60',
    spots: [
      [36, -9.6],
      [37.6, -10.4],
      [31.5, -4.4],
    ],
    speed: 1.3,
  },
  {
    n: '혜운',
    job: '암자 스님',
    far: 1,
    home: [13, -33],
    coat: 1,
    top: '#a3a8a6',
    git: '#7f8583',
    belt: '#8a4a2c',
    hem: '#7f8583',
    style: 'bald',
    skin: '#f3c8a2',
    wide: 1,
    spots: [
      [12, -32],
      [15, -30.6],
      [10, -30.6],
    ],
  },
);
WHO.push(
  {
    n: '서 감찰',
    job: '한양에서 온 감찰',
    home: [-7, -3.6],
    coat: 1,
    top: '#8e2f3a',
    git: '#6f222c',
    badge: 1,
    hat: 'samo',
    style: 'up',
    hair: '#6b6660',
    brow: '#4a4540',
    beard: '#8a857c',
    stern: 1,
    wide: 1,
    old: 1,
    shoe: '#1b1a20',
    size: 1.04,
    spots: [
      [-4.4, -3],
      [-1.6, -1.8],
      [2.6, -7],
    ],
  },
  {
    n: '변 행수',
    job: '한양의 쌀 상인',
    far: 1,
    home: [-23, 27],
    coat: 1,
    top: '#6d4a8c',
    git: '#4f3368',
    motif: '#c9a4e0',
    belt: '#f2c14b',
    hat: 'gat',
    bead: '#d98a3d',
    style: 'up',
    beard: '#1f1613',
    blush: '#ff8a6a90',
    skin: '#ffd9b8',
    wide: 1,
    fan: 1,
    shoe: '#2b2b33',
    size: 1.08,
    spots: [
      [-21.2, 27],
      [-19, 28.4],
      [-3.4, 2.4],
    ],
  },
);
/* 몸과 얼굴 비율: hw 얼굴 너비, hh 얼굴 길이, bw 몸집, th 키, ns 코 */
const LOOK = {
  최도윤: {
    skin: '#ffe6cf',
    hw: 0.92,
    hh: 1.07,
    bw: 0.88,
    th: 1.1,
    ns: [0.8, 1.2, 0.8],
    f: { ew: 32, eh: 25, lid: 0.24, tl: -0.1, bt: 6, by: 4, mole: [[-112, 322, 6]], m: 'tiny', bl: 32 },
    lidc: '#f0c8a8',
  },
  봉선: {
    crown: 1,
    band: 0,
    skin: '#ffcfa6',
    hw: 1.13,
    hh: 0.97,
    bw: 1.16,
    th: 0.97,
    ns: [1.3, 0.95, 1],
    f: { cres: 1, ew: 36, bt: 14, cheek: 78, dimple: 1, mw: 40, m: 'grin', by: 8 },
    blush: '#ff6a55c0',
  },
  돌쇠: {
    skin: '#c98558',
    hw: 1.1,
    hh: 1.02,
    bw: 1.16,
    th: 1.06,
    ns: [1.7, 1.25, 1.3],
    nose: '#b56f45',
    f: { dot: 1, ew: 26, eh: 34, bt: 19, flat: 1, uni: 1, stub: 1, mw: 32, by: 14 },
    freckle: 0,
  },
  '한 훈장': {
    hw: 0.95,
    hh: 1.05,
    bw: 0.92,
    th: 0.93,
    ns: [1.1, 1.4, 1.2],
    glasses: 1,
    f: { ew: 26, eh: 27, bt: 13, bushy: 1, by: -10, crow: 1, tl: -0.1, m: 'soft' },
  },
  연화: {
    locks: 1,
    skin: '#ffe9d9',
    hw: 0.93,
    hh: 0.98,
    bw: 0.87,
    th: 1.02,
    ns: [0.65, 0.8, 0.65],
    flower: '#ff7d9c',
    f: { ew: 36, eh: 50, tl: 0.1, bt: 6, fold: 1, m: 'tiny', lip: '#e0385a', bl: 24 },
  },
  개똥이: {
    skin: '#e8b083',
    hw: 1.06,
    hh: 0.94,
    ns: [1.2, 0.9, 1],
    tuft: 1,
    f: {
      ew: 36,
      eh: 42,
      sp: 96,
      bt: 13,
      ba: 5,
      gap: 1,
      m: 'grin',
      dirt: [
        [-120, 300, 20, 9],
        [96, 398, 16, 8],
      ],
    },
  },
  '정 사또': {
    skin: '#ffd0a8',
    hw: 1.14,
    hh: 1,
    bw: 1.24,
    th: 1,
    ns: [1.6, 1.1, 1.3],
    nose: '#ee9a78',
    bs: 'curl',
    f: { ew: 29, eh: 34, bt: 17, ba: 9, frown: 1, smileln: 1, m: 'flat', bl: 34 },
  },
  만복: {
    skin: '#d9976a',
    hw: 1.03,
    hh: 0.98,
    bw: 1.02,
    th: 0.94,
    ns: [1.25, 1, 1.2],
    nose: '#c97f55',
    bs: 'chin',
    f: { ew: 33, eh: 39, sp: 94, bt: 12, ba: -8, by: -6, m: 'grin', gold: 1, crow: 1, scar: [88, 176, 118, 214] },
  },
  소을: {
    skin: '#ffdcc0',
    hw: 0.96,
    hh: 1.04,
    bw: 0.92,
    th: 1.08,
    ns: [0.8, 1.1, 0.8],
    f: { ew: 33, eh: 34, tl: -0.22, bt: 7, ba: -6, fold: 1, mole: [[48, 398, 6]], m: 'soft', lip: '#c9605e', bl: 26 },
  },
  분이: {
    loops: 1,
    skin: '#ffdfc6',
    hw: 1.12,
    hh: 0.93,
    ns: [0.8, 0.8, 0.8],
    f: { ew: 41, eh: 53, sp: 98, bt: 8, by: -4, cheek: 74, m: 'tiny' },
    blush: '#ff7d86c0',
  },
  덕배: {
    skin: '#ab6a45',
    hw: 1.05,
    hh: 1.05,
    bw: 1.12,
    th: 1.03,
    ns: [1.5, 1.2, 1.3],
    nose: '#b3553c',
    bs: 'full',
    hair: '#5a4a42',
    beard: '#5a4a42',
    f: { ew: 33, eh: 21, lid: 0.2, bt: 16, bc: '#4a3c35', crow: 1, fore: 1, m: 'flat', scar: [104, 300, 150, 372] },
    lidc: '#925636',
    blush: '#c8403c80',
  },
  순덕: {
    kerchief: '#e9b85a',
    band: 0,
    style: 'bald',
    skin: '#e3a274',
    hw: 1.08,
    hh: 1.03,
    bw: 1.12,
    th: 1.1,
    ns: [1.25, 1.05, 1.1],
    f: {
      ew: 31,
      eh: 31,
      bt: 16,
      flat: 1,
      fold: 1,
      m: 'soft',
      mw: 32,
      smudge: [
        [-128, 318, 26, 11],
        [118, 392, 18, 8],
        [22, 150, 20, 7],
      ],
    },
  },
  '박 이방': {
    skin: '#ecd3a8',
    hw: 0.86,
    hh: 1.12,
    bw: 0.82,
    th: 1.13,
    ns: [0.8, 1.7, 1.4],
    bs: 'thin',
    f: { ew: 35, eh: 17, tl: 0.3, lid: 0.1, bt: 7, ba: 13, bag: 1, gaunt: 1, m: 'smirk', bl: 34 },
    lidc: '#d3b083',
  },
  칠복: {
    skin: '#cf9870',
    hw: 0.94,
    hh: 1.05,
    bw: 0.84,
    ns: [0.9, 0.9, 0.9],
    shag: 1,
    f: { ew: 36, eh: 47, tl: -0.12, bt: 8, ba: -9, bag: 1, gaunt: 1, m: 'soft', mw: 20, dirt: [[118, 326, 18, 8]] },
  },
  혜운: {
    skin: '#f0bd92',
    hw: 1.06,
    hh: 1.08,
    bw: 1.08,
    th: 1.02,
    ns: [1.3, 1.3, 1.1],
    lobes: 1,
    f: { cres: 1, ew: 33, bt: 9, bl: 26, by: 6, fore: 1, smileln: 1, m: 'soft', mw: 34, bc: '#8a7a6c' },
  },
  '서 감찰': {
    skin: '#e6b48c',
    hw: 1,
    hh: 1.1,
    bw: 0.98,
    th: 1.14,
    ns: [1.1, 1.6, 1.3],
    bs: 'trim',
    f: { ew: 33, eh: 24, tl: 0.16, lid: 0.12, bt: 15, ba: 12, frown: 1, m: 'down', bl: 32 },
    lidc: '#cf9770',
  },
  '변 행수': {
    skin: '#ffcdb0',
    hw: 1.24,
    hh: 0.98,
    bw: 1.36,
    th: 0.96,
    ns: [1.5, 0.9, 1.2],
    nose: '#ef8f74',
    bs: 'curl',
    f: { dot: 1, ew: 22, eh: 26, sp: 80, bt: 8, by: -2, ba: -6, mole: [[92, 404, 11]], m: 'thick', cheek: 80, my: 372 },
  },
};
for (const o of WHO) Object.assign(o, LOOK[o.n] || {});
/* 머리에 붙는 개인 특징 */
function features(hk, o, hair) {
  const H2 = new T.Color(hair).multiplyScalar(1.45);
  /* 얹은머리: 굵게 땋아 머리에 두른다 */
  if (o.crown) {
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * PI * 2;
      hk.add(
        ball(0.115, 12, 9),
        i % 2 ? hair : H2,
        [Math.cos(a) * 0.36, 0.4 + 0.05 * Math.sin(a) + (i % 2 ? 0.025 : 0), -0.03 + Math.sin(a) * 0.34],
        [0, -a, i % 2 ? 0.6 : -0.6],
        [1.15, 0.95, 0.85],
      );
    }
    hk.add(rbox(0.12, 0.26, 0.04, 0.02), '#c8402f', [0.33, 0.36, 0.2], [0.2, 0.7, 0.3]);
  }
  if (o.kerchief) {
    hk.add(
      skull(new T.SphereGeometry(HR * 1.115, 40, 24, 0, PI * 2, 0, PI * 0.47)),
      (x, y, z) => (Math.abs(Math.round(x * 16)) % 3 == 0 ? '#d99a3c' : o.kerchief),
      [0, 0.03, -0.02],
      [-0.36, 0, 0],
      [1.02, 1, 1.02],
    );
    hk.add(ball(0.08, 12, 9), o.kerchief, [0, -0.17, -0.56]);
    for (const q of [-1, 1]) hk.add(rbox(0.12, 0.3, 0.04, 0.02), o.kerchief, [q * 0.09, -0.33, -0.57], [0.15, 0, q * 0.35]);
  }
  if (o.loops)
    for (const q of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const a = -0.6 + i * 0.62;
        hk.add(
          ball(0.07, 10, 8),
          i % 2 ? hair : H2,
          [q * (0.53 + Math.cos(a) * 0.1), -0.12 + Math.sin(a) * 0.17, -0.02],
          [0, 0, 0],
          [1, 0.9, 1],
        );
      }
      hk.add(rbox(0.17, 0.08, 0.05, 0.02), '#f2c14b', [q * 0.55, 0.07, 0.05], [0, 0, q * 0.3]);
      hk.add(ball(0.035, 8, 6), '#d6402f', [q * 0.55, 0.07, 0.09]);
    }
  if (o.locks)
    for (const q of [-1, 1])
      hk.add(
        tube(
          [
            [q * 0.4, 0.22, 0.27],
            [q * 0.485, 0, 0.24],
            [q * 0.48, -0.24, 0.2],
            [q * 0.43, -0.42, 0.17],
          ],
          0.036,
          10,
          7,
        ),
        hair,
      );
  const lens = (s) => {
    hk.add(tor(0.135, 0.016), '#3a2a1c', [s * 0.17, 0.02, 0.475], [0, s * 0.2, 0]);
  };
  if (o.glasses) {
    for (const s of [-1, 1]) {
      lens(s);
      hk.add(
        tube(
          [
            [s * 0.3, 0.03, 0.43],
            [s * 0.43, 0.05, 0.24],
            [s * 0.5, 0.02, 0.04],
          ],
          0.012,
          8,
          5,
        ),
        '#3a2a1c',
      );
    }
    hk.add(
      tube(
        [
          [-0.05, 0.03, 0.5],
          [0, 0.05, 0.51],
          [0.05, 0.03, 0.5],
        ],
        0.013,
        6,
        5,
      ),
      '#3a2a1c',
    );
  }
  if (o.flower) {
    for (let i = 0; i < 6; i++)
      hk.add(
        ball(0.05, 10, 8),
        o.flower,
        [-0.42 + Math.cos(i * 1.05) * 0.055, 0.24 + Math.sin(i * 1.05) * 0.055, 0.2],
        [0, -0.9, 0],
        [1, 1, 0.5],
      );
    hk.add(ball(0.035, 8, 6), '#f2c14b', [-0.45, 0.24, 0.225]);
    for (let i = 0; i < 3; i++) hk.add(ball(0.022, 8, 6), ['#fff', '#f2c14b', '#fff'][i], [-0.46, 0.12 - i * 0.05, 0.2]);
  }
  if (o.tuft)
    for (let i = -2; i < 3; i++)
      hk.add(
        tube(
          [
            [i * 0.04, 0.42, -0.02],
            [i * 0.09, 0.56, -0.03 + 0.03 * i],
            [i * 0.15 + 0.04, 0.63 - Math.abs(i) * 0.03, 0.03],
          ],
          0.028,
          7,
          6,
        ),
        hair,
      );
  if (o.shag) {
    for (let i = -4; i < 5; i++)
      hk.add(
        tube(
          [
            [i * 0.075, 0.38, 0.27 - Math.abs(i) * 0.018],
            [i * 0.092, 0.27, 0.4 - Math.abs(i) * 0.03],
            [i * 0.1 + 0.02 * (i % 2), 0.17 - 0.03 * (i % 2), 0.435 - Math.abs(i) * 0.04],
          ],
          0.034,
          7,
          6,
        ),
        hair,
      );
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        hk.add(
          tube(
            [
              [s * 0.45, 0.15, 0.05 - i * 0.12],
              [s * 0.53, -0.05, 0.04 - i * 0.12],
              [s * 0.55, -0.22 + i * 0.04, 0.02 - i * 0.12],
            ],
            0.035,
            7,
            6,
          ),
          hair,
        );
  }
  if (o.lobes) for (const s of [-1, 1]) hk.add(caps(0.04, 0.09), o.skin, [s * 0.51, -0.17, 0.01]);
  const c = o.beard;
  if (!c) return;
  const st = o.bs;
  if (st == 'curl')
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.02, -0.125, 0.49],
            [s * 0.14, -0.16, 0.475],
            [s * 0.25, -0.13, 0.43],
            [s * 0.29, -0.05, 0.41],
            [s * 0.25, -0.03, 0.43],
          ],
          0.024,
          14,
          7,
        ),
        c,
      );
  if (st == 'thin') {
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.03, -0.12, 0.49],
            [s * 0.12, -0.17, 0.475],
            [s * 0.17, -0.34, 0.44],
            [s * 0.16, -0.52, 0.42],
          ],
          0.013,
          14,
          6,
        ),
        c,
      );
    hk.add(
      tube(
        [
          [0, -0.38, 0.42],
          [0.01, -0.55, 0.45],
          [-0.01, -0.74, 0.43],
        ],
        0.022,
        10,
        6,
      ),
      c,
    );
  }
  if (st == 'chin') {
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.03, -0.12, 0.49],
            [s * 0.13, -0.14, 0.475],
            [s * 0.2, -0.18, 0.44],
          ],
          0.026,
          8,
          6,
        ),
        c,
      );
    for (let i = -2; i < 3; i++)
      hk.add(
        tube(
          [
            [i * 0.03, -0.3, 0.43],
            [i * 0.028, -0.38, 0.45],
            [i * 0.012, -0.47 + Math.abs(i) * 0.02, 0.44],
          ],
          0.03,
          7,
          6,
        ),
        c,
      );
  }
  if (st == 'full') {
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.02, -0.115, 0.49],
            [s * 0.13, -0.14, 0.48],
            [s * 0.23, -0.24, 0.43],
          ],
          0.036,
          9,
          7,
        ),
        c,
      );
    for (let i = -6; i < 7; i++) {
      const a = i * 0.19,
        x = Math.sin(a) * 0.44,
        z = Math.cos(a) * 0.4;
      hk.add(
        tube(
          [
            [x * 1.02, -0.2 - 0.1 * Math.cos(a), z],
            [x * 0.98, -0.4 - 0.05 * Math.cos(a), z * 1.02],
            [x * 0.8, -0.52 - 0.14 * Math.cos(a) + 0.03 * (i % 2), z * 0.98],
          ],
          0.058,
          8,
          7,
        ),
        i % 2 ? c : new T.Color(c).multiplyScalar(0.85),
      );
    }
  }
  if (st == 'trim') {
    for (const s of [-1, 1])
      hk.add(
        tube(
          [
            [s * 0.02, -0.115, 0.49],
            [s * 0.12, -0.135, 0.48],
            [s * 0.2, -0.24, 0.44],
            [s * 0.17, -0.38, 0.4],
          ],
          0.024,
          12,
          7,
        ),
        c,
      );
    for (let i = -3; i < 4; i++)
      hk.add(
        tube(
          [
            [i * 0.05, -0.34, 0.41 - Math.abs(i) * 0.015],
            [i * 0.045, -0.48, 0.42],
            [i * 0.02, -0.58 + Math.abs(i) * 0.03, 0.41],
          ],
          0.036,
          7,
          6,
        ),
        i % 2 ? c : new T.Color(c).multiplyScalar(0.88),
      );
  }
}
