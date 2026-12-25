import { inside, outside } from "./ring";
import { plume } from "./scenery";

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

const drawings = {
  burrow: ["0 0 900 290", `<g class="oak"><path fill="#4a2f1f" stroke="${ink}" stroke-width="6" stroke-linejoin="round" d="M534 140Q562 72 552 34L530 14L540 8L558 24L562 -4H574L574 26L596 6L604 13L580 40Q582 74 622 144Z"/><path class="leaves" d="M486 8Q470 -30 508 -46Q512 -86 556 -80Q590 -108 624 -78Q666 -76 664 -38Q690 -12 656 10Q634 34 600 18Q574 36 548 18Q512 32 486 8Z"/><path class="snow" d="M480 -10Q472 -34 508 -48Q514 -88 556 -82Q590 -110 624 -80Q668 -78 664 -36Q640 -58 614 -50Q590 -70 560 -52Q532 -56 520 -30Q498 -30 480 -10Z"/></g>`
    + shape("#8f3f28", "M286 96V34H320V80Z") + line("M286 50H308M298 34V50M296 66H318M306 50V66", "#5f2618", 3) + shape("#d8c39a", "M279 24H327V38H279Z", 4) + shape("#5f2618", "M292 10H301V24H292ZM306 10H315V24H306Z", 4) + `<path class="snow" d="M277 26Q303 10 329 26V30H277Z"/><path class="smoke" data-smoke="299 8" d="${plume(299, 8, 0)}"/>`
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
    + shape("#4b5f68", "M10 196L18 92L40 70L62 86L70 196Z") + shape("#dfe9ee", "M14 96L18 88L40 66L64 84L62 98L50 90L40 100L28 90Z", 4) + `<g class="runes">${line("M32 118L46 130L32 142M46 118V150M34 160H50M42 160V178", "#8fe3ff", 4)}</g>`
    + shape("#d9c79c", "M96 104C70 100 58 74 74 44C78 70 92 80 116 80Z") + shape("#d9c79c", "M200 104C226 100 238 74 222 44C218 70 204 80 180 80Z") + line("M74 66L82 62M80 82L89 75M222 66L214 62M216 82L207 75", "#9c8350", 3.5)
    + shape("#566a72", "M92 176V112C92 66 118 46 148 46S204 66 204 112V176Z") + shape("#6f868e", "M100 108C102 74 120 56 140 54V106Z", 0) + shape("#b5762f", "M140 44H156V112H140Z", 4) + shape("#b5762f", "M86 104H210V122H86Z", 4)
    + shape(ink, "M102 130H140V148Q120 154 102 146ZM156 130H194V146Q176 154 156 148Z", 0) + shape("#b5762f", "M142 122H154V164L148 172L142 164Z", 4) + [[98, 113], [122, 113], [174, 113], [198, 113]].map(([x, y]) => disc(x, y, 3.2, "#ffe0a0", 1.6)).join("")
    + shape("#8c7763", "M80 172L92 164L104 172L118 163L132 172L148 164L164 172L178 163L192 172L204 164L216 172L212 196H84Z", 4) + line("M100 178L96 190M124 178L122 190M148 178V190M172 178L174 190M196 178L200 190", "#5d4c3d", 3)
    + `<g transform="translate(330 196) rotate(16)">${line("M0 0V-112", "#c08a55", 6)}${shape("#c4483a", "M-3 -92L-14 -104V-128L-3 -116ZM3 -92L14 -104V-128L3 -116Z", 3)}</g>`
    + shape("#e9dcc0", "M222 188H316L306 197H232Z", 4) + shape("#c0793a", "M230 188L238 142H300L308 188Z") + line("M246 186L250 152M260 186L262 152M277 186L276 152M292 186L288 152", "#8a4f20", 4)
    + shape("#fff6e2", "M230 148C228 122 250 112 269 112S310 122 308 148Q304 162 297 150Q290 146 286 160Q279 172 273 156Q266 148 260 160Q253 168 249 152Q240 146 238 154Q232 158 230 148Z", 4) + shape("#8a4f20", "M255 122Q269 114 283 122Q269 131 255 122Z", 3)],
  dice: ["0 0 330 220", shape("#7a4a2b", "M0 200H330V220H0Z") + line("M18 210H140M176 210H312", "#5a3421", 3)
    + shape("#e6d0a0", "M14 186Q12 176 24 176H196Q208 176 206 188L212 202H8Z", 4) + line("M34 190Q60 180 84 192T140 188", "#a5593a", 3) + line("M160 184L172 196M172 184L160 196", "#b3272f", 4)
    + shape("#d9ccb0", "M18 96H50V178H18Z", 4) + shape("#f6ecd9", "M14 98Q12 88 22 88H46Q56 88 54 98V120Q50 128 46 118V108Q40 104 36 112V134Q32 142 28 132V112Q20 106 18 114Z", 4) + `<g class="neon late"><path d="M34 86Q18 70 34 42Q50 70 34 86Z" fill="#ff9a3c"/><path d="M34 85Q26 74 34 60Q42 74 34 85Z" fill="#ffe9a8"/></g>`
    + `<g transform="translate(140 104) scale(1.36)"><path d="M0 -62L54 -31V31L0 62L-54 31V-31Z" fill="#7d1d2c" stroke="${ink}" stroke-width="4.4" stroke-linejoin="round"/><path d="M0 -36L34 24H-34Z" fill="#d0414f"/><path d="M0 -36L0 -62L54 -31Z" fill="#b03141"/><path d="M0 -36L0 -62L-54 -31Z" fill="#e0606a"/><path d="M0 -36L54 -31L34 24Z" fill="#a02a3a"/><path d="M0 -36L-54 -31L-34 24Z" fill="#bd3746"/><path d="M34 24L54 -31V31Z" fill="#84202f"/><path d="M-34 24L-54 -31V31Z" fill="#9a2838"/><path d="M34 24L54 31L0 62Z" fill="#74192a"/><path d="M-34 24L-54 31L0 62Z" fill="#861f30"/><path d="M34 24H-34L0 62Z" fill="#96273a"/>${line("M0 -36L34 24H-34ZM0 -36V-62M0 -36L54 -31M0 -36L-54 -31M34 24L54 -31M34 24L54 31M34 24L0 62M-34 24L0 62M-34 24L-54 31M-34 24L-54 -31", "#ffd37a", 2.4)}</g>`
    + digits(140, 113, 29, "#fff1c9", "20") + digits(185, 80, 13, "#ffd37a", "8", 62) + digits(95, 80, 13, "#ffd37a", "14", -62) + digits(140, 160, 13, "#ffd37a", "2", 180)
    + shape("#2f8f7d", "M232 200L264 144L296 200Z") + shape("#46b39e", "M232 200L264 144V200Z", 0) + digits(264, 184, 17, "#e9fff6", "4") + shape("#8fb6c9", "M286 112H306V130L324 160V194Q324 202 314 202H280Q270 202 270 194V160L286 130Z", 4) + shape("#c4355a", "M276 164H318V192Q318 196 312 196H282Q276 196 276 192Z", 0) + shape("#a8733e", "M284 98H308V114H284Z", 4) + line("M282 168V186", "#ffb8c9", 4)],
  noodles: ["0 0 330 390", shape("#0c1a24", "M10 14H320V378H10Z", 8) + shape("#2a1650", "M20 24H310V210H20Z", 0) + shape("#5a2378", "M20 104H310V210H20Z", 0) + shape("#a83a86", "M20 160H310V210H20Z", 0) + disc(232, 118, 46, "#ff8f6b", 0) + shape("#a83a86", "M186 122H280V127H186ZM188 138H278V144H188Z", 0)
    + shape("#1d1140", "M20 232V96H52V70H74V130H92V58H100V42H104V58H122V150H146V108H178V232ZM200 232V142H222V86H252V160H270V112H310V232Z", 0)
    + [[30, 110], [42, 126], [30, 142], [58, 84], [58, 104], [98, 72], [110, 90], [98, 108], [110, 126], [152, 122], [166, 138], [152, 154], [230, 100], [242, 118], [230, 136], [280, 126], [294, 142], [280, 158]].map(([x, y], n) => shape(["#59e3d2", "#ffd468", "#ff6fae"][n % 3], `M${x} ${y}h7v6h-7Z`, 0)).join("")
    + `<g transform="translate(168 78)">${shape("#ffcf3f", "M-26 4L-16 -8H10L24 2L28 10H-28Z", 3)}${shape("#59e3d2", "M-12 -5H7L14 2H-17Z", 0)}${line("M-20 14H-10M10 14H20", "#59e3d2", 4)}</g>` + line("M206 92H236", "#ff6b57", 3)
    + shape("#17303a", "M20 212H310V368H20Z", 0) + shape("#ffb04e", "M44 258H286V318H44Z", 4) + shape("#6b2d1c", "M52 262H278V274H52Z", 0) + [82, 126, 206, 250].map((x) => shape("#17303a", `M${x - 10} 318V300Q${x - 10} 284 ${x} 284T${x + 10} 300V318Z`, 0) + disc(x, 280, 8, "#17303a", 0)).join("")
    + Array.from({ length: 8 }, (_, n) => shape(n % 2 ? "#f6ecd9" : "#d6322f", `M${36 + n * 32} 240H${68 + n * 32}V262Q${52 + n * 32} 274 ${36 + n * 32} 262Z`, 3)).join("") + shape("#6b2d1c", "M34 316H296V332H34Z", 4) + shape("#4a1f16", "M44 332H286V368H44Z", 4)
    + [40, 290].map((x) => line(`M${x} 262V276`, ink, 3) + shape("#ff5a3c", `M${x - 11} 278H${x + 11}Q${x + 17} 290 ${x + 11} 302H${x - 11}Q${x - 17} 290 ${x - 11} 278Z`, 3)).join("")
    + shape("#0c1a24", "M62 190H268V240H62Z", 5) + `<g class="neon late">${glass("M78 230V202H88Q96 202 96 209T88 217H78M88 217L97 230M108 230L117 202L126 230M111 221H123M138 230V202L149 218L160 202V230M190 202H173V230H190M173 216H187M203 230V202L220 230V202", "#ff4f9a", 3.6)}${glass("M232 214H258Q257 230 245 230T232 214ZM238 208Q235 204 238 200M248 208Q245 204 248 200", "#59e3d2", 3)}</g>`
    + line("M30 340L26 356M302 346L298 362M176 28L170 48M300 40L294 60M36 40L30 60", "#8fd8e6", 2.4)],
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
