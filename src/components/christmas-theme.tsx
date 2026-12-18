import type { CSSProperties } from "react";
import { ChristmasSleigh } from "@/components/christmas-sleigh";
import { COMPANY } from "@/lib/company";
import s from "./christmas-theme.module.css";

/*
 * Christmas overlay: a strand of lights hung from the header, snow falling in three depths, sparkles, the odd
 * shooting star, a snowy tree in the bottom-right corner with a gift tag, and Santa's sleigh flying along
 * the bottom. The greeting uses the site's Lexend type, navy and amber. The decorations are mounted
 * once in src/app/layout.tsx and ignore pointer events.
 *
 * The /book/<tier> ad pages already hide the site's floating buttons with `.eb-float{display:none}`; the
 * overlay carries that class too, so those single-action pages stay plain.
 *
 * It switches itself off after 6 January (ENDS_AT). To take the code out: delete christmas-theme.tsx,
 * christmas-theme.module.css, christmas-sleigh.tsx, both public/assets/christmas-*.webp files and the
 * <ChristmasTheme /> line in layout.tsx.
 */

/**
 * The season ends at midnight IST after 6 January 2027. Pages are prerendered, so this is checked twice: a
 * build after that renders nothing at all, and pages built before it switch the theme off in the browser
 * (the inline script in ChristmasTheme marks <html data-xmas="off"> before the overlay paints), so it goes
 * on time even if nothing is deployed that day.
 */
const ENDS_AT = Date.parse("2027-01-07T00:00:00+05:30");
const ENDED_AT_BUILD = Date.now() >= ENDS_AT;

/** Every word the theme shows. */
const COPY = {
  greeting: "Season's greetings",
  signature: `from ${COMPANY.name}`,
  bubble: "Hi! Merry Christmas",
  bubbleFrom: `from ${COMPANY.name}`,
};

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const f = (n: number) => Math.round(n * 10) / 10;
/** Fixed noise in 0..1, so every build draws the same sky. */
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const starPath = (cx: number, cy: number, outer: number, inner: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? inner : outer;
    return `${i ? "L" : "M"}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`;
  }).join("") + "Z";
const SPARKLE_PATH = "M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z";

/* ---------- Garland ---------- */

// One pattern tile is four swags of wire with three bulbs each; it repeats across any screen width.
const SWAG = 140;
const SAG = 16;
const HOOK_Y = 3;
const SWAGS = 4;
const TILE = SWAG * SWAGS;
const STRAND_H = 64;

const BULB_COLORS = ["red", "amber", "blue", "white"] as const;
type BulbColor = (typeof BULB_COLORS)[number];
/** Bulb shading and halo per colour; amber and blue are the brand's own. Each halo colour twinkles on its own clock. */
const BULB: Record<BulbColor, { light: string; deep: string; halo: string; t: string; phase: string }> = {
  red: { light: "#ff8d98", deep: "#b0253a", halo: "#ff5a6a", t: "6.8s", phase: "0s" },
  amber: { light: "#ffe08a", deep: "#e08a00", halo: "#ffb020", t: "5.6s", phase: "-2.1s" },
  blue: { light: "#d6e6ff", deep: "#2f6fd6", halo: "#7fb2ff", t: "7.4s", phase: "-4.6s" },
  white: { light: "#fffaf0", deep: "#d9b77a", halo: "#ffe6b0", t: "4.9s", phase: "-1.3s" },
};
const BULB_SHAPE = "M-3.4 4.4C-4.9 8.8-3 15.3 0 16.7C3 15.3 4.9 8.8 3.4 4.4Z";
const BULBS = [-9, 5, -3, 10, -6, 2, 8, -4, 4, -10, 6, -2].map((tilt, i) => {
  const t = [0.22, 0.5, 0.78][i % 3];
  const x = (Math.floor(i / 3) + t) * SWAG;
  const y = HOOK_Y + 4 * SAG * t * (1 - t); // on the swag's curve
  const a = (tilt * Math.PI) / 180;
  // gx, gy: the middle of the tilted bulb, where its halo goes.
  return { x: f(x), y: f(y), tilt, color: BULB_COLORS[i % 4], gx: f(x - 10 * Math.sin(a)), gy: f(y + 10 * Math.cos(a)) };
});
const wire = (dy: number, sag: number) =>
  Array.from({ length: SWAGS }, (_, j) => `M${j * SWAG} ${HOOK_Y + dy}Q${j * SWAG + SWAG / 2} ${HOOK_Y + dy + 2 * sag} ${(j + 1) * SWAG} ${HOOK_Y + dy}`).join("");

function Strand() {
  return (
    <svg className={s.strand}>
      <defs>
        {BULB_COLORS.map((c) => (
          <linearGradient key={c} id={`xmas-bulb-${c}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={BULB[c].light} />
            <stop offset="1" stopColor={BULB[c].deep} />
          </linearGradient>
        ))}
        {/* x="50%": the tile starts mid-screen, so the strand is symmetric on every width. */}
        <pattern id="xmas-strand" x="50%" width={TILE} height={STRAND_H} patternUnits="userSpaceOnUse">
          <path d={wire(0.8, SAG + 1.2)} fill="none" stroke="#0e2a22" strokeWidth="1" opacity="0.7" />
          <path d={wire(0, SAG)} fill="none" stroke="#1b3d31" strokeWidth="1.6" />
          {/* A small red bow at every hook. */}
          {Array.from({ length: SWAGS + 1 }, (_, j) => (
            <g key={j} transform={`translate(${j * SWAG} ${HOOK_Y + 2.5})`}>
              <path d="M0 0L-3.4 8.5M0 0L3.4 8.5" stroke="#9e2433" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M0 0C-5.5-5.5-10.5-0.5-6.5 2.6ZM0 0C5.5-5.5 10.5-0.5 6.5 2.6Z" fill="#c4303e" stroke="#9e2433" strokeWidth="0.7" />
              <circle r="1.8" fill="url(#xmas-gold)" />
            </g>
          ))}
          {BULBS.map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.tilt})`}>
              <rect x="-2.3" y="-1" width="4.6" height="5.6" rx="1" fill="#4b4030" />
              <path d={BULB_SHAPE} fill={`url(#xmas-bulb-${b.color})`} />
              <ellipse cx="-1.3" cy="8.6" rx="0.9" ry="2.4" fill="#fff" opacity="0.6" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#xmas-strand)" />
    </svg>
  );
}

function Glow({ color }: { color: BulbColor }) {
  const b = BULB[color];
  return (
    <svg className={s.glow} style={vars({ "--t": b.t, "--phase": b.phase })}>
      <defs>
        <radialGradient id={`xmas-halo-${color}`}>
          <stop offset="0" stopColor={b.halo} stopOpacity="0.9" />
          <stop offset="0.4" stopColor={b.halo} stopOpacity="0.35" />
          <stop offset="1" stopColor={b.halo} stopOpacity="0" />
        </radialGradient>
        <pattern id={`xmas-glow-${color}`} x="50%" width={TILE} height={STRAND_H} patternUnits="userSpaceOnUse">
          {BULBS.filter((x) => x.color === color).map((x, i) => (
            <circle key={i} cx={x.gx} cy={x.gy} r="13" fill={`url(#xmas-halo-${color})`} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#xmas-glow-${color})`} />
    </svg>
  );
}

/** A fir sprig: a slightly bent stem with needles on both sides, shorter towards the tip. */
function sprig(ox: number, oy: number, deg: number, len: number, needle: number, seed: number) {
  const a = (deg * Math.PI) / 180;
  const [ux, uy, px, py] = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)];
  const at = (t: number) => {
    const bend = Math.sin(t * Math.PI) * len * 0.07;
    return [ox + ux * len * t + px * bend, oy + uy * len * t + py * bend];
  };
  let d = `M${f(ox)} ${f(oy)}`;
  for (let k = 1; k <= 6; k++) {
    const [x, y] = at(k / 6);
    d += `L${f(x)} ${f(y)}`;
  }
  const n = Math.round(len / 3.6);
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1);
    const [x, y] = at(t);
    const l = needle * (1 - 0.45 * t);
    for (const side of [-1, 1]) {
      const na = a + side * (0.9 + (rand(seed + i * 7 + side) - 0.5) * 0.25);
      // Whole units: invisible at this size, and it keeps the markup on every page smaller.
      d += `M${Math.round(x)} ${Math.round(y)}l${Math.round(Math.cos(na) * l)} ${Math.round(Math.sin(na) * l)}`;
    }
  }
  return d;
}

const BOUGH = {
  back: [[2, 126], [18, 118], [34, 108], [50, 96], [66, 84], [82, 70]].map(([deg, len], i) => sprig(-4, -4, deg, len, 13, i * 101)).join(""),
  front: [[10, 108], [28, 100], [44, 92], [60, 80], [76, 66], [90, 52]].map(([deg, len], i) => sprig(-2, -2, deg, len, 11, 700 + i * 101)).join(""),
  tips: [[16, 84], [36, 74], [56, 62]].map(([deg, len], i) => sprig(0, 0, deg, len, 7, 1400 + i * 101)).join(""),
};
const HOLLY_LEAF = "M0 0L4-4L7-2.6L10-6L13-3.4L16.5-6L18.5-2.8L22-3.6L24 0L22 3.6L18.5 2.8L16.5 6L13 3.4L10 6L7 2.6L4 4Z";

/** The top-left corner cluster; the right corner reuses it mirrored. */
function Bough() {
  return (
    <g id="xmas-bough">
      <g fill="none" strokeLinecap="round">
        <path d={BOUGH.back} stroke="#123a30" strokeWidth="2" />
        <path d={BOUGH.front} stroke="#22604a" strokeWidth="1.7" />
        <path d={BOUGH.tips} stroke="#3a8566" strokeWidth="1.1" />
      </g>
      {[
        [46, 30, 8],
        [44, 33, 128],
      ].map(([x, y, deg], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
          <path d={HOLLY_LEAF} fill="#1d5a42" />
          <path d="M1 0H22" stroke="#4a9a76" strokeWidth="0.8" />
        </g>
      ))}
      {[
        [44, 29],
        [49.5, 33],
        [42.5, 35.5],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.5" fill="#c4303e" />
          <circle cx={x - 1.1} cy={y - 1.1} r="1" fill="#fff" opacity="0.7" />
        </g>
      ))}
      <circle cx="78" cy="14" r="2.2" fill="url(#xmas-gold)" />
      <circle cx="22" cy="62" r="2" fill="url(#xmas-gold)" />
    </g>
  );
}

function Garland() {
  return (
    <div className={s.garland}>
      <div className={s.tuck}>
        {BULB_COLORS.map((c) => (
          <Glow key={c} color={c} />
        ))}
        <Strand />
        <div className={`${s.corner} ${s.cornerL}`}>
          {/* An amber bauble with a navy band: the brand's own colours, readable on white and on navy. */}
          <span className={s.pendant}>
            <svg viewBox="0 0 24 64">
              <path d="M12 0V38" stroke="#c9a253" strokeWidth="0.8" />
              <rect x="9" y="36.5" width="6" height="4.5" rx="0.8" fill="url(#xmas-gold)" />
              <circle cx="12" cy="51" r="10.5" fill="url(#xmas-bauble)" />
              <path d="M2.2 49Q12 53.5 21.8 49" fill="none" stroke="#013186" strokeWidth="1.8" />
              <ellipse cx="8.4" cy="46.4" rx="2.2" ry="3.4" fill="#fff" opacity="0.4" transform="rotate(30 8.4 46.4)" />
            </svg>
          </span>
          <svg viewBox="0 0 120 110">
            <Bough />
          </svg>
        </div>
        <div className={`${s.corner} ${s.cornerR}`}>
          <span className={s.pendant}>
            <svg viewBox="0 0 24 64">
              <path d="M12 0V37" stroke="#c9a253" strokeWidth="0.8" />
              <path d={starPath(12, 48, 11.5, 4.8)} fill="url(#xmas-gold)" stroke="#b98328" strokeWidth="0.6" strokeLinejoin="round" />
            </svg>
          </span>
          <svg viewBox="0 0 120 110">
            <use href="#xmas-bough" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------- Snow, sparkles, star ---------- */

type Range = [number, number];
const within = ([lo, hi]: Range, t: number) => lo + (hi - lo) * t;
/** One depth of snow: flakes spread evenly across the width (golden-ratio steps), each with its own size, speed and drift. */
function snowLayer(count: number, seed: number, size: Range, secs: Range, opacity: Range, drift: number) {
  return Array.from({ length: count }, (_, i) => {
    const d = within(secs, rand(seed + i));
    return vars({
      "--x": `${f(((i * 0.618034 + seed * 0.013) % 1) * 100)}%`,
      "--s": `${f(within(size, rand(seed + 100 + i)))}px`,
      "--d": `${f(d)}s`,
      "--delay": `${f(-rand(seed + 200 + i) * d)}s`,
      "--drift": `${Math.round((rand(seed + 300 + i) * 2 - 1) * drift)}px`,
      "--o": f(within(opacity, rand(seed + 400 + i))),
    });
  });
}
/** Far: fine slow dust. Mid: soft flakes with a glint. Near: a few big crystals that turn as they fall. */
const SNOW = {
  far: snowLayer(30, 1000, [2, 3.6], [24, 38], [0.3, 0.6], 30),
  mid: snowLayer(22, 2000, [4, 8], [14, 24], [0.5, 0.85], 64),
  near: snowLayer(7, 3000, [14, 24], [10, 16], [0.55, 0.85], 90),
};

/** Shooting stars: [left, top, heading in degrees, cycle s, delay s]. The second one stays off phones. */
const COMETS: [string, string, number, number, number][] = [
  ["78%", "calc(var(--top) + 46px)", 160, 15, 4],
  ["40%", "calc(var(--top) + 120px)", 152, 22, 11],
];

/** [left %, top %, phase s]. The first four are the ones phones keep. */
const SPARKLES: [number, number, number][] = [
  [8, 26, 0],
  [30, 18, -3.1],
  [62, 30, -4.2],
  [88, 44, -1.9],
  [20, 60, -1.4],
  [45, 74, -0.6],
  [70, 62, -2.2],
  [80, 22, -5.1],
  [12, 86, -3.7],
];

/* ---------- Tree ---------- */

// Bulbs on the four strands in christmas-tree.webp, in the artwork's original coordinates.
const TREE_LIGHTS = [
  [476, 394], [536, 429], [610, 428],
  [348, 658], [425, 677], [524, 666], [607, 634],
  [263, 869], [377, 916], [474, 915], [590, 895], [711, 851],
  [310, 1105], [402, 1139], [510, 1151], [675, 1128], [814, 1081],
];

function Tree() {
  return (
    <div className={s.treeWrap}>
      <div className={s.tree}>
        <span className={s.topGlow} />
        {TREE_LIGHTS.map(([x, y], i) => (
          <span
            key={i}
            className={s.light}
            style={vars({ "--x": `${f(x / 10.24)}%`, "--y": `${f(y / 15.36)}%`, "--phase": `${f(-i * 0.79)}s` })}
          />
        ))}
      </div>
      <p className={s.tag}>
        <span className={s.tagLine}>{COPY.greeting}</span>
        <span className={s.tagFrom}>{COPY.signature}</span>
      </p>
    </div>
  );
}

/* ---------- Santa's sleigh (rendered here, flown by ChristmasSleigh) ---------- */

const SLEIGH_ART = "/assets/christmas-sleigh.webp";

// Coordinates in the 1536 × 1024 transparent sprite sheet. The cuts overlap at each
// joint so the legs can swing without exposing the page between them and the body.
const TEAM = [
  {
    name: "chestnut",
    hitch: [310, 128],
    buckle: [406, 803],
    scale: 0.24,
    phase: "0s",
    body: "M0 496H750V770H562L542 810Q518 850 481 861H300Q230 852 209 810H0Z",
    rear: "M0 783H215Q292 743 346 850V1024H0Z",
    hip: "266px 821px",
    front: "M436 860Q448 781 505 798L536 796L566 769H750V955H436Z",
    shoulder: "509px 811px",
  },
  {
    name: "russet",
    hitch: [464, 103],
    buckle: [1195, 315],
    scale: 0.243,
    phase: "-0.42s",
    body: "M780 0H1536V280H1345Q1332 345 1272 374H1090Q1026 363 1009 302H780Z",
    rear: "M780 293H1016Q1086 265 1135 366V495H780Z",
    hip: "1055px 332px",
    front: "M1230 367Q1245 283 1298 314L1328 301L1341 285H1536V458H1230Z",
    shoulder: "1307px 319px",
  },
  {
    name: "honey",
    hitch: [635, 81],
    buckle: [1201, 801],
    scale: 0.235,
    phase: "-0.85s",
    body: "M780 496H1536V743H1358Q1335 836 1272 851H1087Q1024 848 996 794H780Z",
    rear: "M780 774H1012Q1062 742 1124 841V1024H780Z",
    hip: "1048px 814px",
    front: "M1236 850Q1249 741 1312 784L1336 779L1352 755H1536V900H1236Z",
    shoulder: "1320px 792px",
  },
];

function SpritePart({ id, cut, motion, pivot }: { id: string; cut: string; motion?: string; pivot?: string }) {
  return (
    <g className={motion} style={{ transformOrigin: pivot }}>
      <clipPath id={`xmas-${id}`}>
        <path d={cut} />
      </clipPath>
      <use href="#xmas-art" clipPath={`url(#xmas-${id})`} />
    </g>
  );
}

// Pivot each deer at its harness so both reins stay attached throughout its stride.
function Reindeer({ deer }: { deer: (typeof TEAM)[number] }) {
  const { name, hitch, buckle, scale, phase } = deer;
  return (
    <g transform={`translate(${hitch.join(" ")}) scale(${scale})`} style={vars({ "--phase": phase })}>
      <g className={s.bound}>
        <g transform={`translate(${-buckle[0]} ${-buckle[1]})`}>
          <SpritePart id={`${name}-rear`} cut={deer.rear} motion={s.kick} pivot={deer.hip} />
          <SpritePart id={`${name}-front`} cut={deer.front} motion={s.reach} pivot={deer.shoulder} />
          <SpritePart id={name} cut={deer.body} />
        </g>
      </g>
    </g>
  );
}

// Both reins pass through each buckle. The closer one hangs a little lower.
function rein(sag: number) {
  let path = "M175 117";
  let [x, y] = [175, 117];
  for (const { hitch: [nextX, nextY] } of TEAM) {
    path += `Q${(x + nextX) / 2} ${(y + nextY) / 2 + sag} ${nextX} ${nextY}`;
    [x, y] = [nextX, nextY];
  }
  return path;
}

const NEAR_REIN = rein(19);
const FAR_REIN = rein(3);

function SleighScene() {
  return (
    <div className={s.scene}>
      <svg viewBox="0 0 714 200">
        <defs>
          <image id="xmas-art" href={SLEIGH_ART} width="1536" height="1024" />
          <radialGradient id="xmas-lantern">
            <stop stopColor="#fffde7" />
            <stop offset=".26" stopColor="#ffdf80" stopOpacity=".72" />
            <stop offset="1" stopColor="#ffaf32" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="xmas-trail">
            <stop stopColor="#ffca57" stopOpacity="0" />
            <stop offset="1" stopColor="#ffeb9d" />
          </linearGradient>
        </defs>

        {/* Glitter falls away from the runners. */}
        <path d="M-172 169Q-53 201 75 187Q-36 209-172 169" fill="url(#xmas-trail)" />
        {Array.from({ length: 20 }, (_, i) => (
          <g key={i} transform={`translate(${f(12 + rand(i) * 52)} 187)`}>
            <g className={s.dust} style={vars({ "--phase": `${-i * 80}ms`, "--drift": `${f(rand(i + 82) * 46 - 32)}px` })}>
              {i % 4 === 0 ? (
                <>
                  <circle r="14" fill="url(#xmas-lantern)" opacity=".5" />
                  <path d={SPARKLE_PATH} transform="scale(.62) translate(-12 -12)" fill="#ffd36d" />
                </>
              ) : (
                <circle r={f(0.8 + rand(i + 33) * 1.6)} fill="#ffc451" />
              )}
            </g>
          </g>
        ))}

        <g className={s.team}>
          <path d={FAR_REIN} stroke="#9f5424" strokeWidth="1.6" fill="none" />
          {TEAM.map((deer) => <Reindeer key={deer.name} deer={deer} />)}
          <path d={NEAR_REIN} stroke="#80411b" strokeWidth="2.6" fill="none" />
          <path d={NEAR_REIN} stroke="#ffcf67" strokeWidth="1.2" fill="none" transform="translate(0 -.45)" />
          {TEAM.map(({ name, hitch: [x, y] }) => (
            <circle key={name} cx={x} cy={y} r="2.4" fill="#fff0b0" stroke="#b67c22" />
          ))}
        </g>

        <g transform="translate(-12 41) scale(.315)">
          <SpritePart id="mitten" cut="M450 0H590V175H467L450 130Z" motion={s.waveArm} pivot="484px 148px" />
          <SpritePart id="santa" cut="M0 0H450V119L471 158L524 168H606V125H760V495H0Z" />
          <circle className={s.lantern} cx="668" cy="201" r="68" fill="url(#xmas-lantern)" />
        </g>
      </svg>
      <p className={s.bubble}>
        <svg viewBox="0 0 24 24" className={s.greetingStar}>
          <path d={SPARKLE_PATH} />
        </svg>
        {COPY.bubble}
        <span className={s.bubbleFrom}>{COPY.bubbleFrom}</span>
      </p>
    </div>
  );
}

/** Mounted once, in the root layout. */
export function ChristmasTheme() {
  if (ENDED_AT_BUILD) return null;
  return (
    <>
      {/* <html> carries suppressHydrationWarning (for the /book A/B script), so this attribute is safe. */}
      <script dangerouslySetInnerHTML={{ __html: `Date.now()>=${ENDS_AT}&&document.documentElement.setAttribute("data-xmas","off")` }} />
      {/* eb-float: hidden with the floating buttons on the /book/<tier> ad pages. */}
      <div className={`${s.layer} eb-float`} aria-hidden="true" inert>
        <svg className={s.defs}>
          <defs>
            <linearGradient id="xmas-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff0b8" />
              <stop offset="0.5" stopColor="#f2c35a" />
              <stop offset="1" stopColor="#c98a22" />
            </linearGradient>
            <radialGradient id="xmas-bauble" cx="0.36" cy="0.32" r="0.75">
              <stop offset="0" stopColor="#fff1c2" />
              <stop offset="0.45" stopColor="#ffb020" />
              <stop offset="1" stopColor="#c27306" />
            </radialGradient>
            {/* A six-armed snow crystal */}
            <g id="xmas-crystal">
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <path key={a} transform={`rotate(${a})`} d="M0-2V-11M0-5L-3-8M0-5L3-8M0-8.4L-1.8-10.4M0-8.4L1.8-10.4" />
              ))}
              <circle r="2" />
            </g>
          </defs>
        </svg>
        <div className={s.atmosphere} />
        <div className={s.snow}>
          <div className={s.far}>
            {SNOW.far.map((style, i) => (
              <span key={i} className={s.flake} style={style}>
                <i />
              </span>
            ))}
          </div>
          <div className={s.mid}>
            {SNOW.mid.map((style, i) => (
              <span key={i} className={s.flake} style={style}>
                <i />
              </span>
            ))}
          </div>
          <div className={s.near}>
            {SNOW.near.map((style, i) => (
              <span key={i} className={s.flake} style={style}>
                <i>
                  <svg viewBox="-12 -12 24 24" fill="none" strokeLinecap="round">
                    <use href="#xmas-crystal" stroke="#a9c6f2" strokeWidth="2.6" opacity="0.55" />
                    <use href="#xmas-crystal" stroke="#fff" strokeWidth="1.2" />
                  </svg>
                </i>
              </span>
            ))}
          </div>
        </div>
        <div className={s.sparkles}>
          {SPARKLES.map(([x, y, phase], i) => (
            <span key={i} className={s.sparkle} style={vars({ "--x": `${x}%`, "--y": `${y}%`, "--phase": `${phase}s` })}>
              <svg viewBox="0 0 24 24">
                <path d={SPARKLE_PATH} />
              </svg>
            </span>
          ))}
        </div>
        <div className={s.comets}>
          {COMETS.map(([x, y, angle, cycle, delay], i) => (
            <span key={i} className={s.comet} style={vars({ "--cx": x, "--cy": y, "--angle": `${angle}deg`, "--cd": `${cycle}s`, "--cdelay": `${delay}s` })}>
              <i />
            </span>
          ))}
        </div>
        <Garland />
        <Tree />
        <ChristmasSleigh art={SLEIGH_ART}>
          <SleighScene />
        </ChristmasSleigh>
      </div>
    </>
  );
}
