/*
 * Ізометричне креслення: будівля (архітектура) переходить у набір екранів інтерфейсу (UI/UX).
 * Усе в одній ізометрії, лінії кольору `accent` на фоні `canvas`; лише оформлення.
 */
type Point3 = readonly [number, number, number];
type Pair = readonly [number, number];

const COS = 0.866;
const SIN = 0.5;
const ORIGIN_X = 250;
const ORIGIN_Y = 190;

const round = (value: number) => value.toFixed(1);

/** Точка простору → точка екрана (ізометрія: x вправо-вниз, y вліво-вниз, z вгору). */
const project = ([x, y, z]: Point3): Pair => [
  ORIGIN_X + (x - y) * COS,
  ORIGIN_Y + (x + y) * SIN - z,
];

/** Площина з початком `o` і осями `u`, `v`: (a, b) від 0 до 1 → точка екрана. */
function plane(o: Point3, u: Point3, v: Point3) {
  return (a: number, b: number) =>
    project([o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b]);
}
type Plane = ReturnType<typeof plane>;

const poly = (at: Plane, corners: readonly Pair[]) =>
  corners
    .map(([a, b], index) => {
      const [x, y] = at(a, b);
      return `${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
    })
    .join("") + "Z";

const segs = (at: Plane, lines: readonly (readonly [number, number, number, number])[]) =>
  lines
    .map(([a1, b1, a2, b2]) => {
      const [x1, y1] = at(a1, b1);
      const [x2, y2] = at(a2, b2);
      return `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}`;
    })
    .join("");

const FULL = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
] as const;

const box = (x: number, y: number, z: number, w: number, d: number, h: number) => ({
  top: plane([x, y, z + h], [w, 0, 0], [0, d, 0]),
  left: plane([x, y + d, z], [w, 0, 0], [0, 0, h]),
  right: plane([x + w, y, z], [0, d, 0], [0, 0, h]),
});

const base = box(0, 0, 0, 260, 170, 80);
const upper = box(30, 15, 80, 190, 110, 70);
const wing = box(260, 50, 0, 250, 70, 55);
const tower = box(110, -70, 0, 80, 80, 215);
/** Сходи перед нижнім об'ємом: п'ять ступенів, що знижуються до землі. */
const steps = Array.from({ length: 5 }, (_, index) => box(60, 170 + index * 14, 0, 150, 14, 56 - index * 11));

/** Ряд заскленої стрічки з імпостами на фасаді. */
const ribbon = (at: Plane, from: number, to: number, mullions: number) => ({
  frame: poly(at, [
    [from, 0.22],
    [to, 0.22],
    [to, 0.74],
    [from, 0.74],
  ]),
  bars: segs(
    at,
    Array.from({ length: mullions }, (_, index) => {
      const a = from + ((to - from) * (index + 1)) / (mullions + 1);
      return [a, 0.22, a, 0.74] as const;
    }),
  ),
});

const baseLeft = ribbon(base.left, 0.06, 0.94, 7);
const baseRight = ribbon(base.right, 0.1, 0.9, 5);
const upperLeft = ribbon(upper.left, 0.06, 0.94, 6);
const wingLeft = ribbon(wing.left, 0.05, 0.95, 9);
const wingRight = ribbon(wing.right, 0.1, 0.9, 3);

/** Вертикальні вузькі вікна вежі. */
const slots = (at: Plane, count: number) =>
  segs(
    at,
    Array.from({ length: count }, (_, index) => {
      const a = (index + 0.5) / count;
      return [a, 0.06, a, 0.94] as const;
    }),
  ) +
  segs(at, [
    [0, 0.25, 1, 0.25],
    [0, 0.5, 1, 0.5],
    [0, 0.75, 1, 0.75],
  ]);

/** Сітка на покрівлі крила. */
const roofGrid = (at: Plane) =>
  segs(
    at,
    Array.from({ length: 9 }, (_, index) => [(index + 1) / 10, 0, (index + 1) / 10, 1] as const),
  ) + segs(at, [[0, 0.5, 1, 0.5]]);

/** Ізометрична сітка землі. */
const floor = plane([0, -100, 0], [800, 0, 0], [0, 420, 0]);
const floorGrid =
  segs(
    floor,
    Array.from({ length: 17 }, (_, index) => [index / 16, 0, index / 16, 1] as const),
  ) +
  segs(
    floor,
    Array.from({ length: 9 }, (_, index) => [0, index / 8, 1, index / 8] as const),
  );

/** Штрихування тіні на правій стіні. */
const hatch = (at: Plane, from: number, to: number, step: number) =>
  segs(
    at,
    Array.from({ length: Math.round((to - from) / step) + 1 }, (_, index) => {
      const a = from + index * step;
      return [a, 0.04, a, 0.96] as const;
    }),
  );

/** План першого поверху на землі перед крилом: контур, стіни, двері, вісі. */
const ground = plane([260, 140, 0], [250, 0, 0], [0, 110, 0]);
const groundPlan =
  poly(ground, FULL) +
  segs(ground, [
    [0.3, 0, 0.3, 0.55],
    [0.3, 0.55, 0.62, 0.55],
    [0.62, 0.3, 0.62, 1],
    [0.62, 0.3, 1, 0.3],
    [0.12, 0.2, 0.3, 0.2],
  ]);

/** Екран інтерфейсу: площина в тій самій ізометрії, що й фасади. */
const screen = (x: number, y: number, z: number, w: number, h: number) =>
  plane([x, y, z], [w, 0, 0], [0, 0, h]);

const screenMain = screen(640, 10, 70, 240, 170);
const screenFront = screen(780, -20, 20, 210, 150);
const screenTop = screen(720, -120, 160, 160, 110);
const screenChart = screen(960, -60, 150, 190, 120);
const screenSmall = screen(560, 80, 130, 110, 70);
const screenPhone = screen(1120, -120, 10, 90, 170);
const chips = [screen(560, -60, 250, 70, 20), screen(640, -150, 120, 80, 20), screen(1000, 70, 190, 60, 20)];

/** Плоскі каркаси сторінок на землі: сітка прямокутників. */
const flatA = plane([600, 175, 0], [160, 0, 0], [0, 90, 0]);
const flatB = plane([830, 80, 0], [130, 0, 0], [0, 80, 0]);
const flatGrid = (at: Plane, columns: number, rows: number) => {
  const cells: (readonly [number, number][])[] = [];
  for (let c = 0; c < columns; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      const a1 = (c + 0.1) / columns;
      const a2 = (c + 0.9) / columns;
      const b1 = (r + 0.1) / rows;
      const b2 = (r + 0.9) / rows;
      cells.push([[a1, b1], [a2, b1], [a2, b2], [a1, b2]]);
    }
  }
  return cells.map((cell) => poly(at, cell)).join("");
};

/** Вертикальна проєкційна лінія від кута екрана до землі. */
const drop = (x: number, y: number, z: number) => {
  const [x1, y1] = project([x, y, z]);
  const [x2, y2] = project([x, y, 0]);
  return `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}`;
};

/** Рамка екрана з рядком кнопок вікна. */
const chrome = (at: Plane) =>
  poly(at, FULL) + segs(at, [[0, 0.88, 1, 0.88]]) + poly(at, [[0.04, 0.92], [0.07, 0.92], [0.07, 0.96], [0.04, 0.96]]);

const imageBox = (at: Plane, a1: number, b1: number, a2: number, b2: number) =>
  poly(at, [
    [a1, b1],
    [a2, b1],
    [a2, b2],
    [a1, b2],
  ]) + segs(at, [[a1, b1, a2, b2], [a1, b2, a2, b1]]);

const textLines = (at: Plane, a1: number, a2: number, from: number, step: number, count: number) =>
  segs(
    at,
    Array.from({ length: count }, (_, index) => {
      const b = from - index * step;
      return [a1, b, index === count - 1 ? a1 + (a2 - a1) * 0.6 : a2, b] as const;
    }),
  );

const button = (at: Plane, a1: number, b1: number, a2: number, b2: number) =>
  poly(at, [
    [a1, b1],
    [a2, b1],
    [a2, b2],
    [a1, b2],
  ]);

const bars = (at: Plane) =>
  [0.1, 0.24, 0.38, 0.52, 0.66, 0.8]
    .map((a, index) => {
      const top = [0.3, 0.5, 0.4, 0.7, 0.55, 0.65][index];
      return poly(at, [
        [a, 0.12],
        [a + 0.08, 0.12],
        [a + 0.08, top],
        [a, top],
      ]);
    })
    .join("");

const lineChart = (at: Plane) => {
  const points: readonly Pair[] = [
    [0.08, 0.2],
    [0.24, 0.45],
    [0.4, 0.34],
    [0.58, 0.62],
    [0.74, 0.5],
    [0.92, 0.72],
  ];
  return points
    .map(([a, b], index) => {
      const [x, y] = at(a, b);
      return `${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
    })
    .join("");
};

const [nodeA, nodeB, nodeC, nodeD, nodeE, nodeF, nodeG, nodeH] = [
  project([510, 85, 55]),
  screenMain(0, 0.55),
  project([200, 60, 150]),
  screenSmall(0, 0.5),
  screenFront(0, 0.5),
  project([150, -30, 215]),
  screenTop(0, 0.5),
  screenPhone(0, 0.5),
];

const curve = (from: Pair, to: Pair, lift: number) =>
  `M${round(from[0])} ${round(from[1])}C${round(from[0] + 40)} ${round(from[1] - lift)} ${round(to[0] - 40)} ${round(to[1] + lift)} ${round(to[0])} ${round(to[1])}`;

const arrow = ([x, y]: Pair) => `M${round(x - 8)} ${round(y - 4)}L${round(x)} ${round(y)}L${round(x - 8)} ${round(y + 4)}`;

/** Розмірна лінія між двома точками екрана зі засічками на кінцях. */
const dimension = ([x1, y1]: Pair, [x2, y2]: Pair) =>
  `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}M${round(x1 - 5)} ${round(y1)}H${round(x1 + 5)}M${round(x2 - 5)} ${round(y2)}H${round(x2 + 5)}`;

export interface ContactBlueprintProps {
  /** Підпис блоку для читача екрана; якщо порожній, креслення вважається оформленням. */
  label?: string;
}

/**
 * Завершальний блок сторінки «Контакти» (`id="contact-blueprint"`) на фоні `canvas`: ізометричне
 * креслення на всю ширину сторінки. Ліворуч будівля (об'єми, засклені стрічки, план, розмірні лінії),
 * праворуч екрани інтерфейсу в тій самій ізометрії (сторінка, дашборд, графік), поєднані з будівлею
 * лініями зв'язку. Лише оформлення, для читача екрана приховане.
 */
export function ContactBlueprint({ label }: ContactBlueprintProps) {
  return (
    <section data-reveal="line" id="contact-blueprint" className="bg-canvas pb-section">
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        strokeLinecap="round"
        preserveAspectRatio="xMidYMid slice"
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className="pointer-events-none aspect-cover h-auto w-full text-accent tablet:aspect-auto"
      >
        {/* Допоміжні вісі й земля */}
        <path d={floorGrid} strokeOpacity="0.12" />
        <g strokeOpacity="0.3">
          <path d="M0 520H1440" strokeDasharray="10 4 2 4" />
          <path d={groundPlan} />
          <path d="M70 330L-60 405M70 330L720 705M510 90L1000 -190" strokeDasharray="2 5" />
        </g>
        <g strokeOpacity="0.6">
          <circle cx="40" cy="470" r="9" />
          <circle cx="190" cy="555" r="9" />
          <circle cx="480" cy="560" r="9" />
          <circle cx="1020" cy="470" r="9" /><circle cx="60" cy="560" r="9" /><circle cx="770" cy="660" r="9" />
        </g>

        {/* Будівля: вежа позаду, нижній об'єм, верхній об'єм, крило, сходи */}
        <g className="fill-canvas" strokeWidth="1.4">
          <path d={poly(tower.left, FULL)} />
          <path d={poly(tower.right, FULL)} />
          <path d={poly(tower.top, FULL)} />
          <path d={poly(wing.left, FULL)} />
          <path d={poly(wing.right, FULL)} />
          <path d={poly(wing.top, FULL)} />
          <path d={poly(base.left, FULL)} />
          <path d={poly(base.right, FULL)} />
          <path d={poly(base.top, FULL)} />
          <path d={poly(upper.left, FULL)} />
          <path d={poly(upper.right, FULL)} />
          <path d={poly(upper.top, FULL)} />
          {steps.map((step, index) => (
            <path key={index} d={poly(step.left, FULL) + poly(step.top, FULL) + poly(step.right, FULL)} />
          ))}
        </g>
        <g strokeOpacity="0.9">
          <path d={baseLeft.frame} />
          <path d={baseRight.frame} />
          <path d={upperLeft.frame} />
          <path d={wingLeft.frame} />
          <path d={wingRight.frame} />
        </g>
        <g strokeOpacity="0.45">
          <path d={baseLeft.bars} />
          <path d={baseRight.bars} />
          <path d={upperLeft.bars} />
          <path d={wingLeft.bars} />
          <path d={wingRight.bars} />
          <path d={slots(tower.left, 5)} />
          <path d={slots(tower.right, 5)} />
          <path d={roofGrid(wing.top)} />
          <path d={hatch(upper.right, 0.1, 0.9, 0.08)} />
          <path d={hatch(wing.right, 0.1, 0.9, 0.1)} />
        </g>

        {/* Лінії зв'язку: від будівлі до екранів */}
        <g strokeOpacity="0.8" strokeDasharray="4 3">
          <path d={curve(nodeA, nodeB, 40)} />
          <path d={curve(nodeC, nodeD, 70)} />
          <path d={curve(nodeA, nodeE, -30)} />
          <path d={curve(nodeF, nodeG, 90)} />
          <path d={curve(nodeE, nodeH, 60)} />
        </g>
        <g strokeOpacity="0.9">
          <path d={arrow(nodeB)} />
          <path d={arrow(nodeD)} />
          <path d={arrow(nodeE)} />
          <path d={arrow(nodeG)} />
          <path d={arrow(nodeH)} />
        </g>
        <g fill="currentColor" stroke="none">
          <circle cx={nodeA[0]} cy={nodeA[1]} r="3.5" />
          <circle cx={nodeC[0]} cy={nodeC[1]} r="3.5" />
          <circle cx={nodeF[0]} cy={nodeF[1]} r="3.5" />
        </g>

        {/* Екрани інтерфейсу: напівпрозора заливка, крізь неї видно лінії за ними */}
        <g className="fill-canvas" fillOpacity="0.75" strokeWidth="1.4">
          <path d={poly(screenTop, FULL)} />
          <path d={poly(screenChart, FULL)} />
          <path d={poly(screenSmall, FULL)} />
          <path d={poly(screenPhone, FULL)} />
          <path d={poly(screenMain, FULL)} />
          <path d={poly(screenFront, FULL)} />
        </g>
        {/* Каркаси сторінок на землі й проєкційні лінії екранів */}
        <g strokeOpacity="0.55">
          <path d={poly(flatA, FULL) + flatGrid(flatA, 3, 2)} />
          <path d={poly(flatB, FULL) + flatGrid(flatB, 2, 2)} />
        </g>
        <g strokeOpacity="0.3" strokeDasharray="2 4">
          <path d={drop(640, 10, 70) + drop(780, -20, 20) + drop(720, -120, 160) + drop(960, -60, 150) + drop(1120, -120, 10)} />
        </g>
        <g strokeOpacity="0.9">
          <path d={chrome(screenTop)} />
          <path d={chrome(screenPhone)} />
          <path d={chrome(screenChart)} />
          <path d={chrome(screenMain)} />
          <path d={chrome(screenFront)} />
        </g>
        <g strokeOpacity="0.6">
          {/* Головний екран: герой із зображенням, текст, кнопка, три картки */}
          <path d={imageBox(screenMain, 0.06, 0.52, 0.54, 0.84)} />
          <path d={textLines(screenMain, 0.6, 0.94, 0.8, 0.07, 4)} />
          <path d={button(screenMain, 0.6, 0.44, 0.84, 0.34)} />
          <path d={imageBox(screenMain, 0.06, 0.28, 0.3, 0.44)} />
          <path d={imageBox(screenMain, 0.36, 0.28, 0.6, 0.44)} />
          <path d={imageBox(screenMain, 0.66, 0.28, 0.9, 0.44)} />
          <path d={textLines(screenMain, 0.06, 0.9, 0.2, 0.06, 2)} />
          {/* Передній екран: дашборд зі стовпчиками й картками */}
          <path d={bars(screenFront)} />
          <path d={textLines(screenFront, 0.1, 0.9, 0.78, 0.06, 2)} />
          {/* Верхній екран: форма */}
          <path d={button(screenTop, 0.08, 0.7, 0.92, 0.55)} />
          <path d={button(screenTop, 0.08, 0.48, 0.92, 0.33)} />
          <path d={button(screenTop, 0.08, 0.26, 0.4, 0.12)} />
          {/* Графік */}
          <path d={lineChart(screenChart)} strokeOpacity="1" />
          <path d={segs(screenChart, [[0.08, 0.14, 0.92, 0.14], [0.08, 0.14, 0.08, 0.8]])} />
          {/* Телефон: список карток */}
          <path d={imageBox(screenPhone, 0.1, 0.62, 0.9, 0.84)} />
          <path d={textLines(screenPhone, 0.1, 0.9, 0.54, 0.07, 3)} />
          <path d={button(screenPhone, 0.1, 0.24, 0.9, 0.12)} />
          {/* Чипи: перемикачі й теги */}
          {chips.map((chip, index) => (
            <path key={index} d={poly(chip, FULL) + poly(chip, [[0.1, 0.25], [0.3, 0.25], [0.3, 0.75], [0.1, 0.75]])} strokeOpacity="0.9" />
          ))}
          {/* Малий екран: картка з кнопкою */}
          <path d={textLines(screenSmall, 0.1, 0.9, 0.8, 0.14, 2)} />
          <path d={button(screenSmall, 0.1, 0.4, 0.5, 0.15)} />
        </g>

        {/* Розмірні лінії, вузли й позначки */}
        <g strokeOpacity="0.8">
          <path d={dimension(project([-30, 170, 0]), project([-30, 170, 80]))} />
          <path d={dimension(project([-30, 170, 80]), project([-30, 170, 150]))} />
          <path d={dimension(project([30, 140, 0]), project([260, 170, 0]))} />
          <path d={dimension(project([260, 125, 82]), project([510, 125, 82]))} />
          <path d={dimension(project([110, -70, 220]), project([190, -70, 220]))} />
        </g>
        <path d="M1380 60H1400M1390 50V70M300 70H320M310 60V80M1100 590H1120M1110 580V600M60 120H80M70 110V130M1260 330H1280M1270 320V340M700 40H720M710 30V50M20 600H40M30 590V610" strokeOpacity="0.6" />
        <g stroke="none" fill="currentColor" className="font-body" fontSize="12">
          <text x="140" y="372">+3,00</text>
          <text x="140" y="432">±0,00</text>
          <text x="560" y="560">9 600</text>
          <text x="1126" y="598">1440 × 900</text>
          <text x="470" y="170">+6,00</text>
          <text x="620" y="500">1:50</text>
          <text x="420" y="402">А–А</text>
          <text x="1190" y="260">375 × 812</text>
        </g>
      </svg>
    </section>
  );
}
