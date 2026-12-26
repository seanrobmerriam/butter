// Original thumbnail illustrations on a 320 × 168 canvas. Only literal geometry
// from this module is rendered. All coordinates are in viewBox units.
const white = "#fff";
const gray = "#dfe4ec";
const ink = "#a7b3c6";
const frost = "#f2f5f9";
const box = (x: number, y: number, w: number, h: number, r = 7, color = white) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
const bar = (x: number, y: number, w: number, h = 5, color = gray) => box(x, y, w, h, h / 2, color);
const dot = (x: number, y: number, r: number, color = gray) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const path = (d: string, color = ink, width = 3, fill = "none") =>
  `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
const repeat = (count: number, draw: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => draw(i)).join("");
const tick = (x: number, y: number) => path(`M${x} ${y}l4 4 8-9`, white);
const arrow = (x: number, y: number) => path(`M${x} ${y}l5 5 5-5`, ink, 2);
const plus = (x: number, y: number) => path(`M${x - 6} ${y}h12m-6-6v12`);
const cross = (x: number, y: number) => path(`M${x - 4} ${y - 4}l8 8m0-8-8 8`, ink, 2);
const magnifier = (x: number, y: number) =>
  dot(x, y, 7, ink) + dot(x, y, 5, white) + path(`M${x + 5} ${y + 5}l5 5`, ink, 2);
const label = (x: number, y: number, w: number) => bar(x, y, w) + bar(x, y + 10, w * 0.6);
const picture = (x: number, y: number, w: number, h: number, color = gray) =>
  box(x, y, w, h, 4, color) +
  dot(x + w * 0.7, y + h * 0.3, h * 0.1, white) +
  path(
    `M${x + w * 0.08} ${y + h * 0.88}l${w * 0.3} -${h * 0.54} ${w * 0.24} ${h * 0.32} ${w * 0.12} -${h * 0.14} ${w * 0.18} ${h * 0.36}z`,
    white,
    0,
    white,
  );
const menu = (x: number, y: number) =>
  box(x, y, 114, 76) +
  box(x + 6, y + 6, 102, 21, 4, frost) +
  repeat(
    3,
    (i) => box(x + 12, y + 11 + i * 22, 11, 11, 3, gray) + bar(x + 30, y + 14 + i * 22, [56, 70, 42][i]),
  );
const pointer = path("M100 67l10 29 4-10 11-4z", white, 2, ink);
const modal =
  box(73, 32, 174, 104, 10) + bar(87, 48, 72, 7, ink) + label(87, 68, 135) + box(182, 103, 51, 20, 5, ink);
const input = box(68, 67, 184, 34) + bar(81, 82, 69);
const rows = (draw: (y: number, i: number) => string) =>
  repeat(3, (i) => draw(49 + i * 35, i) + bar(128, 46 + i * 35, [80, 62, 94][i], 7, white));
const star = (x: number, color: string) =>
  path(`M${x} 68l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z`, color, 1, color);

export const previews: Record<string, string> = {
  button: box(102, 62, 116, 44, 10) + bar(131, 81, 58, 7),
  "button-group": repeat(3, (i) => box(78 + i * 55, 64, 53, 40, 5) + bar(89 + i * 55, 81, 31, 6)),
  "dropdown-menu": box(103, 23, 114, 32) + bar(116, 37, 54) + arrow(193, 37) + menu(103, 62),
  toggle: box(132, 56, 56, 56, 12) + path("M149 74h22m-22 10h15m-15 10h22", ink, 4),

  avatar: dot(160, 84, 43, white) + dot(160, 72, 14) + path("M132 107q28-36 56 0q-28 27-56 0", gray, 0, gray),
  badge: box(115, 69, 90, 30, 15) + dot(131, 84, 5, ink) + bar(143, 81, 45, 6),
  calendar:
    box(98, 23, 124, 122, 9) +
    bar(135, 37, 50, 6, ink) +
    path("M115 36l-4 4 4 4m90-8 4 4-4 4", ink, 2) +
    repeat(35, (i) =>
      dot(115 + (i % 7) * 15, 60 + Math.floor(i / 7) * 17, i === 17 ? 7 : 3, i === 17 ? ink : gray),
    ),
  card:
    box(93, 21, 134, 126, 10) + picture(102, 30, 116, 60) + label(104, 100, 89) + bar(104, 125, 39, 12, ink),
  carousel:
    repeat(3, (i) => box(34 + i * 86, 54, 80, 60, 7, frost)) +
    box(100, 42, 120, 84) +
    picture(107, 49, 106, 70) +
    repeat(3, (i) => dot(148 + 12 * i, 139, 3, i === 1 ? ink : white)),
  "hover-card":
    bar(84, 119, 78, 7, white) +
    box(121, 35, 138, 72) +
    dot(144, 57, 12) +
    bar(164, 54, 59) +
    label(134, 78, 104) +
    path("M111 112l7 21 4-8 8-3z", white, 2, ink),
  icon: path("M160 119C88 75 137 32 160 64C183 32 232 75 160 119Z", white, 6, white),
  "image-compare":
    box(74, 34, 172, 100) +
    picture(81, 41, 158, 86) +
    box(160, 41, 79, 86, 3, ink) +
    path("M160 40v89", white) +
    dot(160, 84, 14, white) +
    path("M156 80l-4 4 4 4m8-8 4 4-4 4", ink, 2),
  kbd:
    repeat(2, (i) => box(103 + i * 62, 63, 52, 49, 9, ink) + box(103 + i * 62, 58, 52, 48, 9)) +
    path("M123 91V74m-7 7 7-7 7 7m70-6v12h-18m6-6-6 6 6 6", ink, 3),
  marquee: repeat(5, (i) => box(16 + i * 59, 64, 52, 40, 8) + dot(42 + i * 59, 84, 10, i % 2 ? ink : gray)),
  mockup:
    box(62, 34, 150, 100, 8) +
    box(62, 34, 150, 18, 8, frost) +
    repeat(3, (i) => dot(72 + i * 9, 43, 3, ink)) +
    bar(108, 41, 70, 5) +
    picture(74, 62, 126, 60) +
    box(214, 40, 48, 92, 10, ink) +
    box(218, 44, 40, 84, 7) +
    bar(230, 48, 16, 4, ink),
  table:
    box(66, 32, 188, 104) +
    box(70, 36, 180, 23, 4, frost) +
    repeat(4, (i) => repeat(3, (j) => bar(80 + j * 57, 45 + i * 24, 38 - j * 4, 5, i ? gray : ink))),
  timeline:
    bar(105, 45, 3, 79, white) +
    repeat(
      3,
      (i) =>
        dot(106, 46 + i * 38, 8, white) +
        dot(106, 46 + i * 38, 4, ink) +
        bar(127, 39 + i * 38, 88, 6, white) +
        bar(127, 51 + i * 38, 57, 4, frost),
    ),
  tooltip:
    box(108, 43, 104, 34) +
    bar(123, 57, 74) +
    path("M151 76l9 9 9-9", white, 1, white) +
    dot(160, 110, 17, white) +
    dot(160, 104, 2.5, ink) +
    bar(158, 109, 4, 9, ink),
  tree:
    path("M97 49v68h22m-22-35h22", white, 3) +
    repeat(
      3,
      (i) =>
        box(i ? 119 : 87, 36 + i * 34, 21, 17, 4) + bar(i ? 148 : 116, 42 + i * 34, i ? 60 : 93, 6, white),
    ),

  breadcrumb:
    repeat(3, (i) => bar(48 + i * 78, 80, 61, 8, white)) + path("M116 78l6 6-6 6m78-12 6 6-6 6", ink),
  command:
    box(74, 27, 172, 114) +
    magnifier(94, 45) +
    bar(112, 43, 59) +
    bar(74, 62, 172, 1) +
    box(81, 69, 158, 21, 4, frost) +
    repeat(
      3,
      (i) =>
        dot(94, 79 + i * 23, 5) + bar(109, 77 + i * 23, 64 + i * 9) + box(216, 73 + i * 23, 13, 12, 3, gray),
    ),
  "context-menu": menu(126, 63) + pointer,
  menubar: box(47, 65, 226, 38) + repeat(4, (i) => bar(59 + i * 53, 81, 42, 6, i === 0 ? ink : gray)),
  "navigation-menu":
    box(44, 65, 232, 38) + repeat(3, (i) => bar(57 + i * 72, 81, 42, 6) + arrow(105 + i * 72, 82)),
  pagination:
    repeat(5, (i) => box(61 + 40 * i, 67, 36, 34, 6, i === 2 ? ink : white)) +
    path("M82 79l-5 5 5 5m155-10 5 5-5 5", ink, 2) +
    repeat(3, (i) => dot(119 + 40 * i, 84, 4, i === 1 ? white : gray)),
  sidebar:
    box(72, 29, 176, 110) +
    box(77, 34, 57, 100, 5, frost) +
    bar(87, 45, 35, 7, ink) +
    repeat(4, (i) => bar(87, 64 + 15 * i, 35 - (i % 2) * 10)) +
    box(143, 44, 94, 34, 4, gray) +
    label(144, 90, 75),
  stepper:
    bar(92, 76, 136, 4, white) +
    repeat(
      3,
      (i) =>
        dot(92 + i * 68, 78, 15, white) +
        dot(92 + i * 68, 78, 11, i === 0 ? ink : gray) +
        bar(70 + i * 68, 105, 44, 5, white),
    ) +
    tick(86, 78),
  tabs:
    box(61, 62, 198, 44, 10, frost) +
    box(66, 67, 60, 34, 6, white) +
    repeat(3, (i) => bar(76 + i * 64, 81, 40, 6, i ? gray : ink)),

  alert: box(63, 66, 194, 36, 8) + box(71, 74, 20, 20, 6, gray) + label(99, 77, 123),
  "alert-dialog": modal + box(126, 103, 49, 20, 5, gray),
  banner:
    box(29, 67, 262, 34) + dot(47, 84, 8) + bar(64, 81, 106, 6) + bar(201, 75, 47, 18, ink) + cross(275, 84),
  dialog: modal + cross(230, 51),
  empty:
    path("M132 82l10-25h36l10 25v20h-56z", white, 4) +
    path("M132 82h17q11 15 22 0h17", white, 4) +
    bar(117, 117, 86, 6, white),
  popover:
    box(96, 35, 128, 59) +
    label(108, 48, 83) +
    bar(108, 72, 43, 12, ink) +
    path("M151 93l9 9 9-9", white, 1, white) +
    bar(124, 113, 72, 22, white),
  progress: bar(62, 77, 196, 14, white) + bar(65, 80, 119, 8, ink),
  sheet:
    box(70, 32, 180, 104, 8, ink) +
    box(170, 32, 80, 104) +
    cross(237, 46) +
    label(180, 60, 58) +
    bar(180, 112, 59, 13),
  skeleton: dot(93, 84, 22, white) + bar(126, 69, 122, 10, white) + bar(126, 90, 78, 10, white),
  spinner: repeat(
    10,
    (i) =>
      `<g transform="rotate(${36 * i} 160 84)" opacity="${(i + 1) / 10}">${bar(156, 45, 8, 21, white)}</g>`,
  ),
  toast: box(69, 62, 182, 44, 10) + dot(92, 84, 12, ink) + tick(86, 84) + label(114, 77, 91) + cross(234, 84),

  checkbox: rows(
    (y, i) => box(96, y - 10, 20, 20, 4) + (i === 1 ? "" : box(98, y - 8, 16, 16, 3, ink) + tick(100, y)),
  ),
  combobox:
    box(88, 28, 144, 30) +
    magnifier(104, 42) +
    bar(121, 40, 60) +
    arrow(209, 40) +
    box(88, 64, 144, 76) +
    repeat(3, (i) => bar(103, 78 + 22 * i, 58 + i * 14)) +
    path("M206 102l4 4 7-8", ink, 2),
  field: bar(68, 49, 68, 7, white) + input + bar(68, 112, 125, 5, white),
  "file-upload":
    box(75, 34, 170, 100, 10) +
    '<rect x="83" y="42" width="154" height="84" rx="7" stroke="#c5ceda" stroke-dasharray="5 5" stroke-width="2" fill="none"/>' +
    path("M160 90V62m-11 11 11-11 11 11", ink, 4) +
    bar(117, 103, 86, 6),
  input: input + bar(155, 75, 2, 18, ink),
  "input-group": input + box(70, 69, 42, 30, 5, frost) + magnifier(89, 83) + bar(121, 82, 66),
  "input-otp": repeat(
    6,
    (i) => box(55 + i * 36, 65, 30, 38, 6) + (i < 3 ? dot(70 + i * 36, 84, 4, ink) : ""),
  ),
  label: bar(92, 59, 66, 8, white) + box(92, 78, 136, 31, 5, ink) + box(94, 80, 132, 27, 4, gray),
  "number-input":
    box(86, 64, 148, 40) +
    bar(98, 82, 15, 3, ink) +
    bar(124, 64, 1, 40) +
    bar(195, 64, 1, 40) +
    bar(148, 80, 24, 8) +
    plus(215, 84),
  radio: rows((y, i) => dot(106, y, 11, white) + dot(106, y, 7, i === 0 ? ink : gray)),
  rating: repeat(5, (i) => star(80 + 40 * i, i < 4 ? white : ink)),
  select: input + arrow(227, 81),
  slider:
    bar(60, 80, 200, 8, white) + bar(60, 80, 127, 8, ink) + dot(185, 84, 13, white) + dot(185, 84, 8, ink),
  switch: bar(119, 63, 82, 42, white) + dot(180, 84, 16, ink),
  "tags-input":
    box(51, 64, 218, 40) +
    repeat(
      2,
      (i) => box(58 + i * 81, 71, 76, 26, 6, frost) + bar(66 + i * 81, 82, 40) + cross(122 + i * 81, 84),
    ) +
    bar(225, 76, 2, 17, ink),
  textarea: box(72, 42, 176, 84) + label(85, 57, 128) + path("M230 119l10-10m-3 10 3-3", ink, 2),

  "chain-of-thought":
    path("M100 47v74", gray, 2) +
    repeat(3, (i) => dot(100, 47 + i * 37, 9, i === 2 ? white : ink) + bar(121, 44 + i * 37, [92, 68, 80][i], 6, white)),
  chat:
    box(92, 22, 136, 124, 10) +
    box(151, 34, 66, 20, 10, ink) +
    label(104, 65, 84) +
    box(169, 88, 48, 18, 9, ink) +
    box(102, 116, 116, 21, 7, frost) +
    bar(110, 124, 44),
  checkpoint: path("M82 65v38l12-9 12 9V65z", ink, 3, ink) + bar(119, 81, 78, 3, white) + box(206, 71, 46, 25, 6),
  confirmation: modal + box(125, 103, 51, 20, 5, frost),
  context:
    '<circle cx="160" cy="84" r="36" stroke="#fff" stroke-width="12" fill="none"/>' +
    '<circle cx="160" cy="84" r="36" stroke="#a7b3c6" stroke-width="12" fill="none" stroke-dasharray="95 226" transform="rotate(-90 160 84)"/>',
  "copy-button": box(143, 45, 48, 56, 7, gray) + box(129, 61, 48, 56, 7) + label(138, 77, 29),
  "file-tree":
    box(88, 28, 144, 112) +
    repeat(4, (i) => box(101 + (i === 0 ? 0 : 16), 42 + i * 23, 12, 12, 3, i === 0 ? ink : gray) + bar(120 + (i === 0 ? 0 : 16), 45 + i * 23, [50, 62, 44, 56][i])),
  "inline-citation":
    bar(76, 42, 96, 7, white) + box(180, 35, 58, 21, 10, ink) + box(112, 66, 132, 68) + label(125, 80, 92) + bar(125, 110, 76),
  message: box(150, 34, 100, 34, 14, ink) + dot(80, 101, 13, white) + label(104, 92, 122),
  "model-selector":
    box(88, 28, 144, 30) + dot(104, 43, 6, ink) + bar(118, 40, 60) + arrow(209, 40) + menu(103, 66),
  plan:
    box(88, 23, 144, 122, 10) +
    bar(102, 37, 80, 7, ink) +
    repeat(3, (i) => dot(108, 63 + i * 19, 5) + bar(121, 60 + i * 19, [80, 62, 74][i])) +
    box(178, 116, 42, 18, 5, ink),
  "prompt-input": box(66, 46, 188, 76, 12) + bar(81, 62, 88) + plus(87, 104) + box(218, 88, 26, 26, 7, ink),
  queue: repeat(3, (i) => box(86, 38 + i * 33, 148, 27, 6) + dot(101, 51 + i * 33, 5, i === 0 ? ink : gray) + bar(115, 49 + i * 33, [84, 66, 74][i])),
  reasoning: dot(94, 52, 9, ink) + bar(112, 48, 96, 7, white) + bar(92, 74, 3, 52, ink) + label(108, 78, 118) + bar(108, 100, 96) + bar(108, 116, 62),
  sources: repeat(3, (i) => box(84 + i * 12, 38 + i * 22, 138, 48, 8, i === 2 ? white : i === 1 ? frost : gray)) + bar(120, 98, 82, 6, ink) + bar(120, 111, 52),
  "stack-trace":
    box(82, 32, 156, 104) + dot(98, 50, 6, ink) + bar(112, 47, 98, 6, ink) + repeat(4, (i) => bar(98, 70 + i * 15, [112, 88, 124, 70][i])),
  subagent: box(130, 28, 60, 34, 8, ink) + path("M160 62v17m-54 13V79h108v13", white) + repeat(2, (i) => box(76 + i * 108, 92, 60, 34, 8)),
  suggestion: repeat(2, (i) => box(66 + i * 100, 49, 88, 28, 14) + bar(83 + i * 100, 60, 54)) + box(100, 90, 120, 28, 14) + bar(119, 101, 82),
  task: dot(94, 48, 10, ink) + tick(89, 48) + bar(114, 45, 100, 7, white) + repeat(3, (i) => bar(114, 70 + i * 19, [94, 118, 70][i], 5)) + bar(93, 66, 2, 58, white),
  terminal:
    box(74, 30, 172, 108, 9, ink) + bar(74, 50, 172, 1, white) + path("M90 68l8 7-8 7", white) + bar(108, 73, 62, 5, white) + bar(90, 95, 104, 5, gray) + bar(90, 111, 72, 5, gray),
  "test-results":
    box(82, 30, 156, 108) + bar(96, 44, 98, 7, ink) + bar(200, 44, 24, 7) + repeat(3, (i) => dot(103, 72 + i * 21, 6, ink) + bar(118, 69 + i * 21, [84, 66, 76][i])),
  tool: box(76, 38, 168, 92, 9) + dot(93, 55, 6, ink) + bar(107, 52, 66, 6, ink) + arrow(224, 53) + box(88, 72, 144, 46, 5, frost) + label(98, 84, 88),

  accordion: repeat(
    3,
    (i) => box(72, 34 + i * 35, 176, 30, 6) + bar(85, 47 + i * 35, 77 + i * 12) + arrow(224, 47 + i * 35),
  ),
  "aspect-ratio": box(76, 37, 168, 94) + picture(83, 44, 154, 80) + path("M99 55H93v6m128 52h6v-6", ink, 3),
  collapsible: box(76, 45, 168, 78) + bar(90, 60, 69, 6, ink) + plus(224, 63) + label(90, 87, 127),
  "scroll-area":
    box(90, 29, 140, 110) +
    repeat(6, (i) => bar(102, 42 + i * 16, i % 2 ? 73 : 102)) +
    bar(218, 38, 5, 92, frost) +
    bar(218, 58, 5, 39, ink),
  separator: bar(76, 60, 94, 6, white) + bar(76, 83, 168, 2, ink) + bar(76, 103, 122, 6, white),
};
