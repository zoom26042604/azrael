import { inside, outside } from "./ring";

const ink = "#071a1f";
const shape = (fill: string, d: string, stroke = 5) => `<path fill="${fill}" d="${d}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="round"` : ""}/>`;
const line = (d: string, color = ink, width = 4) => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const disc = (x: number, y: number, r: number, fill: string, stroke = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}"` : ""}/>`;
const word = (x: number, y: number, size: number, fill: string, text: string, turn = 0) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle"${turn ? ` transform="rotate(${turn} ${x} ${y - size * 0.35})"` : ""}>${text} </text>`;
const strokes: Record<string, string> = { 0: "M3 0Q0 0 0 5T3 10T6 5T3 0Z", 1: "M1 2L4 0V10", 2: "M0 2Q1 0 3 0Q6 0 6 3Q6 5 0 10H6", 4: "M5 10V0L0 7H7", 8: "M3 0Q0 0 0 2.5T3 5T6 2.5T3 0ZM3 5Q0 5 0 7.5T3 10T6 7.5T3 5Z" };
const digits = (x: number, y: number, tall: number, color: string, text: string, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${tall / 10}) translate(${-(text.length * 9 - 3) / 2} -5)" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${[...text].map((sign, i) => `<path transform="translate(${i * 9})" d="${strokes[sign]}"/>`).join("")}</g>`;
const round = (value: number) => Math.round(value * 10) / 10;

function egg(id: string, x: number, y: number, tilt: number, size: number, dark: string, plain: string, vein: string) {
  const wide = (v: number) => 41 * Math.sqrt(Math.max(0, 1 - v * v)) * (1 + 0.16 * v);
  const scales: string[] = [];
  const rows = 11;
  for (let row = rows; row >= 0; row -= 1) {
    const v = -0.96 + (row / rows) * 1.84;
    const cy = v * 56;
    for (let k = 7; k >= 0; k -= 1) {
      for (const side of k === 0 ? [0] : [-1, 1]) {
        const turn = ((side * k) + (row % 2) * 0.5) * 0.36;
        if (Math.abs(turn) > 1.5) continue;
        const cx = Math.sin(turn) * wide(v);
        const w = Math.max(1.5, 9.4 * Math.cos(turn) * (0.5 + 0.5 * Math.sqrt(Math.max(0, 1 - v * v))));
        const at = (dx: number, dy: number) => `${round(cx + dx * w)} ${round(cy + dy)}`;
        const tone = (row * 5 + k * 3 + (side > 0 ? 1 : 0)) % 7 === 0 ? vein : plain;
        scales.push(`<path d="M${at(-1, -6)}Q${at(-1.02, 4)} ${at(0, 11)}Q${at(1.02, 4)} ${at(1, -6)}Z" fill="${tone}" stroke="${dark}" stroke-width="1.7"/><path d="M${at(-0.62, -1)}Q${at(-0.5, 4)} ${at(0, 7.4)}" fill="none" stroke="${vein}" stroke-width="1.2" opacity="0.75"/>`);
      }
    }
  }
  const shell = "M0 -58C24 -58 47 -16 47 14C47 42 26 57 0 57S-47 42 -47 14C-47 -16 -24 -58 0 -58Z";
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size})"><clipPath id="${id}"><path d="${shell}"/></clipPath><path d="${shell}" fill="${dark}" stroke="${ink}" stroke-width="9"/><g clip-path="url(#${id})">${scales.join("")}<path d="M47 14C47 42 26 57 0 57S-47 42 -47 14Q-40 40 0 44T47 14Z" fill="${ink}" opacity="0.35"/><path d="M-25 -22Q-18 -42 -6 -48" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.45"/></g></g>`;
}

const wing = (side: 1 | -1) => {
  const at = (x: number, y: number) => `${100 + side * x} ${y}`;
  return `<g class="flutter" transform-origin="100 74"><path fill="#f3e8c8" stroke="${ink}" stroke-width="3" stroke-linejoin="round" d="M${at(12, 78)}C${at(28, 52)} ${at(58, 36)} ${at(97, 14)}C${at(92, 24)} ${at(90, 28)} ${at(91, 34)}C${at(84, 37)} ${at(81, 41)} ${at(81, 48)}C${at(72, 49)} ${at(68, 54)} ${at(66, 61)}C${at(56, 60)} ${at(50, 65)} ${at(46, 72)}C${at(36, 70)} ${at(26, 76)} ${at(14, 86)}Z"/><path fill="none" stroke="#b98a35" stroke-width="1.8" stroke-linecap="round" d="M${at(14, 80)}Q${at(46, 46)} ${at(90, 22)}M${at(18, 80)}Q${at(50, 54)} ${at(86, 36)}M${at(20, 81)}Q${at(48, 62)} ${at(76, 49)}M${at(22, 82)}Q${at(42, 70)} ${at(62, 62)}"/></g>`;
};

const glass = (d: string, color: string, width: number) => line(d, color, width * 2.6).replace("<path", '<path opacity="0.28"') + line(d, color, width) + line(d, "#fffaf0", width * 0.32);
const kana = "M44 50H88M36 72H96Q92 106 58 118M66 136V186M92 206Q82 246 42 264M46 222L88 252M42 292L58 304M42 346Q82 336 96 298";

const drawings = {
  burrow: ["0 0 900 290", `<g class="oak"><path fill="#4a2f1f" stroke="${ink}" stroke-width="6" stroke-linejoin="round" d="M548 92Q560 66 552 34L530 14L540 8L558 24L562 -4H574L574 26L596 6L604 13L580 40Q582 70 602 96Z"/><path class="leaves" d="M486 8Q470 -30 508 -46Q512 -86 556 -80Q590 -108 624 -78Q666 -76 664 -38Q690 -12 656 10Q634 34 600 18Q574 36 548 18Q512 32 486 8Z"/><path class="snow" d="M480 -10Q472 -34 508 -48Q514 -88 556 -82Q590 -110 624 -80Q668 -78 664 -36Q640 -58 614 -50Q590 -70 560 -52Q532 -56 520 -30Q498 -30 480 -10Z"/></g>`
    + shape("#8f3f28", "M286 96V34H320V80Z") + line("M286 50H308M298 34V50M296 66H318M306 50V66", "#5f2618", 3) + shape("#d8c39a", "M279 24H327V38H279Z", 4) + shape("#5f2618", "M292 10H301V24H292ZM306 10H315V24H306Z", 4) + `<path class="snow" d="M277 26Q303 10 329 26V30H277Z"/><g class="smoke"><path d="M300 0Q286 -14 300 -28T296 -58"/></g>`
    + `<path class="mound" d="M-30 292C40 262 96 196 176 142C262 84 340 62 430 64C560 66 640 120 716 178C790 232 846 268 930 292Z"/><path class="mound-lit" d="M176 142C262 84 340 62 430 64C520 66 584 92 640 126C560 100 500 88 424 90C320 92 250 122 176 142Z"/><path class="snow" d="M120 184C200 120 300 62 430 64C560 66 640 120 716 178Q690 170 668 152Q640 156 616 132Q580 134 556 112Q520 118 490 98Q452 108 420 94Q380 104 350 100Q316 120 286 116Q250 142 222 142Q190 166 120 184Z"/>`
    + `<path fill="#3a2a1e" d="M306 292V206A102 102 0 0 1 510 206V292Z"/>` + Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; const [c, n] = [Math.cos(a), Math.sin(a)]; const [w, h] = [i % 2 ? 15 : 17, i % 3 ? 22 : 26]; return `<path transform="translate(${round(408 + c * 98)} ${round(204 + n * 98)}) rotate(${round((a * 180) / Math.PI + 90)})" fill="${["#c4ad82", "#b0986d", "#d3bf97"][i % 3]}" stroke="${ink}" stroke-width="4" stroke-linejoin="round" d="M${-w + 2} ${-h / 2}L${w} ${-h / 2 + 2}L${w - 2} ${h / 2}L${-w} ${h / 2 - 1}Z"/>`; }).join("")
    + [[308, 226], [308, 252], [508, 226], [508, 252]].map(([x, y], i) => shape(["#b0986d", "#d3bf97"][i % 2], `M${x - 13} ${y - 12}H${x + 12}L${x + 13} ${y + 12}H${x - 12}Z`, 4)).join("")
    + disc(408, 206, 80, "#6b4427", 6) + disc(408, 206, 69, "#2f8f5b", 5) + line("M362 158V254M385 142V270M431 142V270M454 158V254M408 138V274", "#1f6b43", 3.6) + `<path fill="none" stroke="#5fbd86" stroke-width="5" stroke-linecap="round" d="M354 178Q368 150 396 144"/>` + line("M341 182H372M341 232H372M366 176L374 182L366 188M366 226L374 232L366 238", ink, 6) + disc(408, 206, 9, "#ffc24a", 4)
    + `<path class="eyebrow" d="M292 150C316 92 360 74 410 74S504 94 526 152Q512 142 504 128Q494 132 486 112Q472 114 460 98Q446 104 432 92Q416 100 402 91Q388 102 372 96Q360 112 346 110Q336 128 322 126Q312 144 292 150Z"/>`
    + [214, 606].map((x) => disc(x, 224, 37, "#c4ad82", 5) + `<circle class="pane" cx="${x}" cy="224" r="25" stroke="${ink}" stroke-width="5"/>` + line(`M${x} 199V249M${x - 25} 224H${x + 25}`, ink, 5) + shape("#6b4427", `M${x - 36} 256H${x + 36}V268H${x - 36}Z`, 4) + [-24, -8, 8, 24].map((dx, i) => disc(x + dx, 253 - (i % 2) * 4, 6, ["#ff7a5c", "#ffd28a", "#f6ecd9"][(i + x) % 3], 2.5)).join("")).join("")
    + shape("#c9b48a", "M330 292L352 272H464L486 292Z", 4) + line("M344 282H474", "#8f7647", 3)
    + shape("#7a4a2b", "M518 292V236H526V292Z", 3) + `<g class="lamp"><path class="glass" stroke="${ink}" stroke-width="4" d="M512 214H532V236H512Z"/><path fill="${ink}" d="M508 214L522 202L536 214Z"/></g>`
    + line("M52 292V246M96 292V238M140 292V236M36 262H156M36 280H156M676 292V236M720 292V238M764 292V246M660 262H782M660 280H782", ink, 13) + line("M52 292V246M96 292V238M140 292V236M36 262H156M36 280H156M676 292V236M720 292V238M764 292V246M660 262H782M660 280H782", "#c08a55", 6)],
  snitch: ["0 0 200 120", wing(-1) + wing(1) + disc(100, 82, 20, "#e8ab2e", 4) + `<path fill="#ffd468" d="M85 76A17 17 0 0 1 104 66Q92 72 90 84Z"/>` + line("M81 84Q100 94 119 84M84 91Q100 100 116 91M100 62Q92 74 96 86M100 62Q112 70 110 84", "#96621a", 2) + disc(100, 88, 4.5, "#ffd468", 2)],
  platform: ["0 0 200 300", shape("#22383d", "M88 60H102V286H88Z") + shape("#33545a", "M78 280H112V300H78Z") + shape("#22383d", "M60 34H176V44H60Z") + line("M95 74Q120 72 124 44", "#33545a", 6) + disc(95, 26, 9, "#c37a2b") + line("M112 44V58M164 44V58", "#8fb0ad", 4)
    + shape("#8f2222", "M66 58H198V146H66Z") + shape("#f6ecd9", "M74 66H190V138H74Z", 3) + word(132, 84, 17, "#22383d", "PLATFORM") + word(132, 129, 46, "#8f2222", "9¾")
    + shape("#6f4128", "M118 236H196V300H118Z") + line("M118 254H196M138 236V300M176 236V300", "#c37a2b", 5) + shape("#d9a441", "M150 248H164V262H150Z", 3) + line("M144 236V226H170V236", "#3b2217", 6)],
  eggs: ["0 0 320 210", shape("#5a3421", "M36 12Q160 -10 284 12L292 104H28Z") + shape("#472716", "M50 26Q160 6 270 26L276 100H44Z", 0) + line("M96 14V100M224 14V100", "#c37a2b", 9)
    + egg("egg-1", 86, 92, -9, 1, "#123d33", "#2f7d62", "#c69248") + egg("egg-2", 236, 92, 10, 1, "#8c6a35", "#ecdcb4", "#d79f35") + egg("egg-3", 161, 84, 1, 1.06, "#120b10", "#35232b", "#b3272f")
    + shape("#8f2437", "M22 122Q52 108 84 122T150 120T216 122T298 118L300 140H20Z", 4)
    + shape("#7a4a2b", "M18 128H302L294 206H26Z") + line("M22 154H298M25 180H295", "#5a3421", 4) + shape("#c37a2b", "M80 128H98V206H80ZM222 128H240V206H222Z", 4) + shape("#e0a94b", "M146 122H176V156H146Z", 4) + disc(161, 136, 4, ink, 0) + line("M161 138V147", ink, 4)
    + [[89, 142], [89, 192], [231, 142], [231, 192]].map(([x, y]) => disc(x, y, 2.8, "#ffd28a", 0)).join("")],
  helmet: ["0 0 360 220", shape("#7a4a2b", "M0 196H360V218H0Z") + line("M20 207H150M190 207H338", "#5a3421", 3)
    + shape("#e6d6b0", "M66 92C34 92 6 66 10 14C22 44 42 58 76 58Z") + line("M18 40Q24 34 30 33M26 58Q34 50 40 49M38 72Q46 62 54 60M54 82Q58 70 66 64", "#a88f5c", 3.5)
    + shape("#e6d6b0", "M172 92C204 92 232 66 228 14C216 44 196 58 162 58Z") + line("M220 40Q214 34 208 33M212 58Q204 50 198 49M200 72Q192 62 184 60M184 82Q180 70 172 64", "#a88f5c", 3.5)
    + shape("#5f7475", "M58 196V104C58 50 86 20 119 20S180 50 180 104V196H146V150L119 172L92 150V196Z") + shape("#7f9696", "M68 100C68 58 90 32 112 28V96Q90 92 68 100Z", 0) + line("M70 118V186M168 118V186", "#465859", 4)
    + shape("#93a9a7", "M110 18H128V108H110Z", 4) + shape("#93a9a7", "M52 94Q119 74 186 94V116Q152 104 128 116V160L119 170L110 160V116Q86 104 52 116Z") + shape(ink, "M70 122Q88 116 102 126Q100 142 88 142Q74 140 70 122ZM168 122Q150 116 136 126Q138 142 150 142Q164 140 168 122Z", 0)
    + [[64, 104], [84, 98], [154, 98], [174, 104], [119, 34], [119, 56], [119, 78]].map(([x, y]) => disc(x, y, 3.4, "#dbe6df", 1.8)).join("")
    + shape("#93a9a7", "M236 188H346L334 197H248Z", 4) + shape("#b5692f", "M250 188C240 158 250 134 268 130H314C332 134 342 158 332 188Z") + line("M262 184Q256 158 270 140M278 186Q274 160 282 144M304 186Q308 160 300 144M320 184Q326 158 312 140", "#83431b", 4)
    + shape("#fff6e2", "M254 148C250 124 272 112 291 112S332 124 328 148Q324 160 318 150Q312 142 307 154Q301 172 294 156Q289 146 283 158Q276 170 271 154Q264 144 254 148Z", 4) + shape("#d9c49b", "M278 122Q291 115 304 122Q291 131 278 122Z", 3)],
  jar: ["0 0 330 220", shape("#7a4a2b", "M0 200H330V220H0Z") + line("M18 210H140M176 210H312", "#5a3421", 3)
    + shape("#a8733e", "M62 8H142V34H62Z") + line("M74 18H84M104 24H118M126 16H132", "#7c4f25", 3) + shape("#9fd0c6", "M50 32H154V46L166 62V188Q166 200 154 200H50Q38 200 38 188V62L50 46Z") + shape("#2d7f78", "M43 78H161V186Q161 195 152 195H52Q43 195 43 186Z", 0) + line("M43 78Q102 70 161 78", "#b9e6da", 4)
    + `<g class="swim"><path d="M108 132C128 140 146 134 142 156C139 174 120 170 112 182C104 178 116 164 124 156C112 158 98 152 92 146Z" fill="#a5607f" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M70 132C64 108 84 94 104 100C124 106 128 130 112 146C96 160 76 154 70 132Z" fill="#c98aa4" stroke="${ink}" stroke-width="4"/>${line("M72 140Q60 146 62 160M78 148Q70 156 74 168M88 153Q84 162 90 172M66 128Q54 128 52 138", "#c98aa4", 6)}<ellipse cx="82" cy="128" rx="9" ry="11" fill="#5b2036" stroke="${ink}" stroke-width="2.5"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="translate(82 128) rotate(${a})" d="M-2 -10L0 -4L2 -10Z" fill="#f6ecd9"/>`).join("")}${line("M100 108Q114 114 114 128", "#e9bccb", 4)}</g>`
    + line("M56 72V176", "#e6fbf3", 7) + line("M150 86V120", "#e6fbf3", 4) + disc(128, 96, 4, "#e6fbf3", 0) + disc(120, 86, 2.6, "#e6fbf3", 0) + disc(134, 112, 2.6, "#e6fbf3", 0)
    + `<g transform="translate(252 138)"><path d="M0 -62L54 -31V31L0 62L-54 31V-31Z" fill="#7d1d2c" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -36L34 24H-34Z" fill="#c43a4a"/><path d="M0 -36L0 -62L54 -31Z" fill="#b03141"/><path d="M0 -36L0 -62L-54 -31Z" fill="#cf4a58"/><path d="M0 -36L54 -31L34 24Z" fill="#a02a3a"/><path d="M0 -36L-54 -31L-34 24Z" fill="#b93545"/><path d="M34 24L54 -31V31Z" fill="#84202f"/><path d="M-34 24L-54 -31V31Z" fill="#9a2838"/><path d="M34 24L54 31L0 62Z" fill="#74192a"/><path d="M-34 24L-54 31L0 62Z" fill="#861f30"/><path d="M34 24H-34L0 62Z" fill="#96273a"/>${line("M0 -36L34 24H-34ZM0 -36V-62M0 -36L54 -31M0 -36L-54 -31M34 24L54 -31M34 24L54 31M34 24L0 62M-34 24L0 62M-34 24L-54 31M-34 24L-54 -31", "#f0c36a", 1.8)}</g>`
    + digits(252, 145, 20, "#ffe7b0", "20") + digits(285, 121, 10, "#f0c36a", "8", 62) + digits(219, 121, 10, "#f0c36a", "14", -62) + digits(252, 179, 10, "#f0c36a", "2", 180)],
  noodles: ["0 0 330 390", line("M8 30H122M20 6V58", "#33545a", 9) + line("M40 30V44M96 30V44M20 52L60 30", "#33545a", 5)
    + shape("#0c1a24", "M14 32H122V378H14Z") + `<g class="neon">${glass("M24 42H112V368H24Z", "#ff4f9a", 4)}<g transform="translate(2 -4)">${glass(kana, "#ff6b57", 5)}</g></g>`
    + shape("#0c1a24", "M150 154H322V336H150Z") + line("M122 200H150M122 300H150", "#33545a", 9)
    + `<g class="neon late">${glass("M172 238H300C298 286 274 306 236 306S174 286 172 238Z", "#59e3d2", 5)}${glass("M184 238Q190 218 202 230T222 226T242 230T262 224T288 238", "#ffc24a", 4)}${glass("M256 222L302 174M268 224L312 184", "#ff4f9a", 3.4)}${glass("M204 206Q194 194 204 184T202 166M232 204Q222 192 232 182T230 164", "#cfe9ef", 3)}${glass("M214 318H258", "#59e3d2", 5)}</g>`],
  ring: ["-150 -110 300 230", shape("#3b5257", "M-128 58L-96 38H92L130 60L112 118H-116Z") + shape("#4f6b70", "M-128 58L-96 38H92L130 60L60 66L-40 62Z", 0) + line("M-60 78L-46 104M22 80L40 74L56 98M84 74L92 92", "#263a3e", 4)
    + `<g transform="translate(0 -14) rotate(-5)">`
    + `<ellipse cx="4" cy="62" rx="98" ry="22" fill="${ink}" opacity="0.45"/>`
    + `<path d="M-100 -24A100 41 0 0 1 100 -24V24A100 41 0 0 1 -100 24Z" fill="#7a4710" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-91 -23A91 36 0 0 1 91 -23V22A91 36 0 0 0 -91 22Z" fill="#a8681c"/><path class="runes" fill="#ffcf6b" d="${inside}"/>`
    + `<path d="M-100 -24A100 41 0 0 0 100 -24V22A100 41 0 0 1 -100 22Z" fill="#eaa928"/><path d="M-100 -24A100 41 0 0 0 100 -24V-14A100 41 0 0 1 -100 -14Z" fill="#ffd873"/><path d="M-100 12A100 41 0 0 0 100 12V22A100 41 0 0 1 -100 22Z" fill="#b87418"/><path d="M-86 -2Q-78 12 -62 19V34Q-82 26 -90 14Z" fill="#fff0b8" opacity="0.8"/>`
    + `<path d="M-100 -24A100 41 0 0 0 100 -24A100 41 0 0 0 -100 -24ZM-91 -23A91 34 0 0 1 91 -23A91 34 0 0 1 -91 -23Z" fill="#ffe08a" fill-rule="evenodd"/>`
    + `<path class="runes" fill="#a5230c" stroke="#ff6a1f" stroke-width="0.9" d="${outside}"/></g>`],
} as const;

export type RelicName = keyof typeof drawings;
export const relicNames = Object.keys(drawings) as RelicName[];
export const relic = (name: RelicName) => ({ box: drawings[name][0], art: drawings[name][1] });
