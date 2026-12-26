import { broad } from "./land";
import { plume } from "./scenery";

const ink = "#071a1f";
const shape = (fill: string, d: string, stroke = 5) => `<path fill="${fill}" d="${d}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="round"` : ""}/>`;
const line = (d: string, color = ink, width = 4) => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const disc = (x: number, y: number, r: number, fill: string, stroke = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}"` : ""}/>`;
const word = (x: number, y: number, size: number, fill: string, text: string, turn = 0) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle"${turn ? ` transform="rotate(${turn} ${x} ${y - size * 0.35})"` : ""}>${text} </text>`;
const round = (value: number) => Math.round(value * 10) / 10;

const wing = (side: 1 | -1) => {
  const at = (x: number, y: number) => `${100 + side * x} ${y}`;
  return `<g class="flutter" transform-origin="100 74"><path fill="#a4e8cf" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" d="M${at(8, 70)}C${at(24, 34)} ${at(62, 8)} ${at(88, 16)}C${at(100, 22)} ${at(90, 50)} ${at(62, 62)}C${at(42, 70)} ${at(22, 74)} ${at(8, 74)}Z"/><path fill="#6fc9b4" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" d="M${at(9, 76)}C${at(30, 72)} ${at(58, 74)} ${at(66, 86)}C${at(68, 98)} ${at(46, 102)} ${at(30, 94)}C${at(20, 90)} ${at(12, 84)} ${at(9, 80)}Z"/><path fill="none" stroke="#2f7f78" stroke-width="2" stroke-linecap="round" d="M${at(14, 68)}Q${at(44, 34)} ${at(82, 24)}M${at(34, 47)}L${at(48, 60)}M${at(54, 34)}L${at(68, 50)}M${at(16, 80)}Q${at(38, 82)} ${at(56, 90)}"/></g>`;
};

const marks = ["M-6 3C-6 -5 0 -5 0 2C0 -5 6 -5 6 3V10", "M-3 -12V4C-3 9 3 8 4 3", "M-5 -1C-3 -6 3 -5 2 0C1 5 -4 4 -4 0M2 0V10M-3 -10L2 -11", "M-5 4C-1 8 5 5 4 0S-3 -5 -3 0M-1 -9H-0.5M3 -10H3.5", "M-6 4C-5 -6 1 -6 0 2C0 7 6 6 6 -1", "M4 -12C-1 -8 1 -2 1 3S-3 9 -5 5M-3 -4C0 -7 4 -5 6 -7"];
function script(wide: number, high: number, middle: number, side: 1 | -1) {
  const count = side > 0 ? 15 : 12;
  const glyphs = Array.from({ length: count }, (_, i) => {
    const turn = Math.PI * (0.18 + (i / (count - 1)) * 0.64);
    const [x, y] = [-Math.cos(turn) * wide, side * Math.sin(turn) * high + middle];
    const slope = Math.atan2(side * Math.cos(turn) * high, Math.sin(turn) * wide) * (180 / Math.PI);
    return `<path transform="translate(${round(x)} ${round(y)}) rotate(${round(slope)}) scale(${round(Math.sin(turn) * 0.95)} 1)" d="${marks[(i * 5 + (i >> 2)) % marks.length]}"/>`;
  }).join("");
  const layer = (color: string, width: number) => `<g fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${glyphs}</g>`;
  return `<g class="runes">${layer("#c22a0a", side > 0 ? 5 : 3.6)}${layer(side > 0 ? "#ffef9a" : "#ff9a3c", side > 0 ? 2 : 1.6)}</g>`;
}

const drawings = {
  burrow: ["0 0 900 290", broad("chene", 580, 122, 214, 190)
    + shape("#8f3f28", "M286 96V34H320V80Z") + line("M286 50H308M298 34V50M296 66H318M306 50V66", "#5f2618", 3) + shape("#d8c39a", "M279 24H327V38H279Z", 4) + shape("#5f2618", "M292 10H301V24H292ZM306 10H315V24H306Z", 4) + `<path class="snow" d="M277 26Q303 10 329 26V30H277Z"/><path class="smoke" data-smoke="299 8" d="${plume(299, 8, 0)}"/>`
    + `<path class="mound" d="M-30 292C40 262 96 196 176 142C262 84 340 62 430 64C560 66 640 120 716 178C790 232 846 268 930 292Z"/><path class="mound-lit" d="M176 142C262 84 340 62 430 64C520 66 584 92 640 126C560 100 500 88 424 90C320 92 250 122 176 142Z"/><path class="snow" d="M120 184C200 120 300 62 430 64C560 66 640 120 716 178Q690 170 668 152Q640 156 616 132Q580 134 556 112Q520 118 490 98Q452 108 420 94Q380 104 350 100Q316 120 286 116Q250 142 222 142Q190 166 120 184Z"/>`
    + `<path fill="#3a2a1e" d="M306 292V206A102 102 0 0 1 510 206V292Z"/>` + Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; const [c, n] = [Math.cos(a), Math.sin(a)]; const [w, h] = [i % 2 ? 15 : 17, i % 3 ? 22 : 26]; return `<path transform="translate(${round(408 + c * 98)} ${round(204 + n * 98)}) rotate(${round((a * 180) / Math.PI + 90)})" fill="${["#c4ad82", "#b0986d", "#d3bf97"][i % 3]}" stroke="${ink}" stroke-width="4" stroke-linejoin="round" d="M${-w + 2} ${-h / 2}L${w} ${-h / 2 + 2}L${w - 2} ${h / 2}L${-w} ${h / 2 - 1}Z"/>`; }).join("")
    + [[308, 226], [308, 252], [508, 226], [508, 252]].map(([x, y], i) => shape(["#b0986d", "#d3bf97"][i % 2], `M${x - 13} ${y - 12}H${x + 12}L${x + 13} ${y + 12}H${x - 12}Z`, 4)).join("")
    + shape("#5a3420", "M336 292V208A72 72 0 0 1 480 208V292Z") + shape("#c4502f", "M345 292V208A63 63 0 0 1 471 208V292Z", 4) + shape("#dd6c42", "M345 292V208A63 63 0 0 1 366 162V292Z", 0) + line("M366 164V292M387 150V292M408 146V292M429 150V292M450 164V292", "#8f3320", 3.4)
    + `<g class="lamp"><path class="glass" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" d="M374 204A34 34 0 0 1 442 204Z"/></g>` + line("M408 170V204M384 180L408 204L432 180", ink, 4)
    + line("M348 220H380M348 274H372", ink, 8) + disc(458, 232, 6, "#ffc24a", 3.5)
    + shape("#2a1a14", "M386 292V256L391 245L401 251H415L425 245L430 256V292Z", 4) + shape("#5a3420", "M392 288V260H424V288Z", 0) + line("M392 262H424", "#ffc24a", 4)
    + `<path class="eyebrow" d="M292 150C316 92 360 74 410 74S504 94 526 152Q512 142 504 128Q494 132 486 112Q472 114 460 98Q446 104 432 92Q416 100 402 91Q388 102 372 96Q360 112 346 110Q336 128 322 126Q312 144 292 150Z"/>`
    + [214, 606].map((x) => disc(x, 224, 37, "#c4ad82", 5) + `<circle class="pane" cx="${x}" cy="224" r="25" stroke="${ink}" stroke-width="5"/>` + line(`M${x} 199V249M${x - 25} 224H${x + 25}`, ink, 5) + shape("#6b4427", `M${x - 36} 256H${x + 36}V268H${x - 36}Z`, 4) + [-24, -8, 8, 24].map((dx, i) => disc(x + dx, 253 - (i % 2) * 4, 6, ["#ff7a5c", "#ffd28a", "#f6ecd9"][(i + x) % 3], 2.5)).join("")).join("")
    + shape("#c9b48a", "M330 292L352 272H464L486 292Z", 4) + line("M344 282H474", "#8f7647", 3)
    + shape("#7a4a2b", "M518 292V236H526V292Z", 3) + `<g class="lamp"><path class="glass" stroke="${ink}" stroke-width="4" d="M512 214H532V236H512Z"/><path fill="${ink}" d="M508 214L522 202L536 214Z"/></g>`
    + line("M52 292V246M96 292V238M140 292V236M36 262H156M36 280H156M676 292V236M720 292V238M764 292V246M660 262H782M660 280H782", ink, 13) + line("M52 292V246M96 292V238M140 292V236M36 262H156M36 280H156M676 292V236M720 292V238M764 292V246M660 262H782M660 280H782", "#c08a55", 6)],
  snitch: ["0 0 200 120", wing(-1) + wing(1) + line("M93 56Q88 42 78 40M107 56Q112 42 122 40", ink, 3.4) + disc(77, 40, 3.4, "#ffc24a", 2.4) + disc(123, 40, 3.4, "#ffc24a", 2.4) + shape("#b9702a", "M88 62A12 11 0 0 1 112 62Z", 3.6) + disc(95.5, 57, 2.2, "#fff6dc", 0) + disc(104.5, 57, 2.2, "#fff6dc", 0) + shape("#e8a030", "M100 62C118 62 122 78 118 92C114 106 106 113 100 116C94 113 86 106 82 92C78 78 82 62 100 62Z", 4) + shape("#ffcf6b", "M97 66C86 68 84 80 86 92C88 101 92 107 97 110Z", 0) + line("M100 63V115M83 80H117M84 95H116", "#7a4413", 2.8)],
  platform: ["0 0 200 300", shape("#a8452c", "M100 26H196V300H100Z") + shape("#c25a38", "M100 26H116V300H100Z", 0) + line(Array.from({ length: 12 }, (_, i) => `M102 ${48 + i * 20}H194` + (i % 2 ? `M122 ${48 + i * 20}V${68 + i * 20}M164 ${48 + i * 20}V${68 + i * 20}` : `M143 ${48 + i * 20}V${68 + i * 20}`)).join(""), "#7d2e1c", 3) + shape("#e8d3a4", "M92 10H200V30H92Z")
    + disc(138, 92, 54, "#1f3f63", 6) + disc(138, 92, 43, "#f6ecd9", 0) + word(138, 109, 46, "#b3272f", "9¾")
    + `<path fill="#3a1710" opacity="0.5" d="M100 150Q124 214 100 290Z"/>` + line("M113 158Q132 214 113 284", "#ffc56e", 4.5) + line("M8 164H22L32 282H100M32 258H100", "#8fb0ad", 7) + disc(46, 289, 9, "#22383d", 4) + disc(46, 289, 2.6, "#8fb0ad", 0)
    + shape("#6b3a22", "M36 210H100V256H36Z") + line("M36 224H100M54 210V256M84 210V256", "#e0a94b", 5)
    + shape("#23434a", "M40 208V160A27 27 0 0 1 94 160V208Z", 4) + shape("#fffaf0", "M49 206C44 186 48 164 67 162C86 164 90 186 85 206Z", 4) + shape("#d9d3c4", "M50 188Q56 204 60 206H49ZM84 188Q78 204 74 206H85Z", 0) + disc(59, 178, 6.6, "#ffc24a", 2.6) + disc(75, 178, 6.6, "#ffc24a", 2.6) + disc(59.5, 178, 2.6, ink, 0) + disc(74.5, 178, 2.6, ink, 0) + shape("#e08a2c", "M64 183H70L67 191Z", 2)
    + line("M52 208V146M67 208V200M67 158V133M82 208V146", "#e0b85c", 2.8) + line("M40 208V160A27 27 0 0 1 94 160V208ZM61 126A6 6 0 0 1 73 126", "#e0b85c", 4)],
  helmet: ["0 0 330 264", shape("#2b5277", "M0 0H330V264H0Z", 0) + shape("#3d6b92", "M0 96Q80 78 170 92T330 82V264H0Z", 0) + shape("#5f8db1", "M0 200L40 128L74 168L128 84L176 156L214 122L262 178L300 140L330 172V264H0Z", 0) + shape("#eaf4f8", "M128 84L152 120L138 114L130 128L118 114L104 122ZM40 128L56 147L44 144L36 152L26 153ZM214 122L230 141L216 137L206 146L196 137ZM300 140L316 157L302 154L292 162L286 157Z", 0)
    + shape("#5b2f2a", "M196 92C176 70 160 40 164 4C180 20 196 24 214 18C208 36 212 50 224 62Z") + line("M196 88C184 66 172 38 166 10M204 82C202 60 204 40 212 22", "#351815", 3)
    + shape("#8d4a35", "M136 104C146 88 162 84 178 90C206 90 238 98 262 122C278 138 298 138 320 122C308 156 276 166 252 150C232 138 214 138 196 134C178 130 166 122 158 114L128 122L142 112L122 110Z") + shape("#d99b62", "M160 114C178 124 212 126 240 140Q214 138 196 134C178 130 168 122 160 114Z", 0)
    + shape("#b56242", "M196 98C190 62 212 26 256 6C256 28 270 40 298 42C284 54 282 68 292 84C274 80 262 88 256 104C242 94 226 98 218 116Z") + line("M202 98C200 66 220 34 254 12M212 102C224 76 252 54 288 46M222 106C236 88 260 78 284 78", "#6e3324", 3.4)
    + shape("#e9dcc0", "M152 90L172 68L168 90Z", 3.4) + shape("#e9dcc0", "M162 90L186 74L176 92Z", 3.4) + disc(149, 100, 3.6, "#ffd23f", 2.2) + shape("#fffaf0", "M130 111L133 117L137 111Z", 0) + shape("#5b2f2a", "M212 134L204 156L213 151L217 161L223 151L231 154L228 136Z", 4)
    + `<g class="neon late">${line("M106 176Q120 160 112 142M122 184Q142 158 128 130M140 190Q166 156 146 120", "#c9f4ff", 6)}</g>`
    + shape("#dce9f2", "M0 214Q50 196 110 208T230 214T330 204V264H0Z") + shape("#a9c4d8", "M0 236Q80 222 170 236T330 230V264H0Z", 0)
    + line("M44 224L18 168", "#8a5a34", 6) + shape("#aebfc8", "M22 180L6 178Q-2 160 12 150L22 164Z", 4) + shape("#5a3a2a", "M36 238C34 208 42 190 64 186C86 190 94 208 92 238Z") + shape("#9c8064", "M38 206L44 190L54 184H76L86 190L92 206L82 202L76 210L66 202L56 210L48 202Z", 4)
    + shape("#e9dcc0", "M48 168C32 166 28 150 36 136C40 150 48 154 58 156ZM84 168C100 166 104 150 96 136C92 150 84 154 74 156Z", 4) + shape("#6f868e", "M46 186V170A20 21 0 0 1 86 170V186L78 190H54Z", 4.5) + shape("#c08a45", "M44 168H88V176H44ZM63 149H69V190H63Z", 3) + disc(94, 218, 19, "#8a5a34", 4.5) + disc(94, 218, 6.5, "#aebfc8", 3)
    + word(222, 246, 33, "#1d3f60", "FUS RO DAH")],
  ring: ["0 0 330 264", shape("#2b0f1c", "M0 0H330V264H0Z", 0) + shape("#4f1822", "M40 264Q30 120 96 40Q165 -10 234 40Q300 120 290 264Z", 0) + shape("#7f2420", "M76 264Q70 150 118 88Q165 50 212 88Q260 150 254 264Z", 0) + shape("#1a0a14", "M0 0H70L52 34L58 70L34 112L40 160L18 206L24 264H0ZM330 0H262L278 38L270 74L296 118L288 166L312 210L304 264H330Z", 0)
    + shape("#e8501f", "M0 214Q40 200 84 212T170 208T252 214T330 204V264H0Z", 0) + shape("#ff9a3c", "M0 230Q50 218 104 230T206 226T330 224V264H0Z", 0) + shape("#ffd76e", "M0 248Q70 238 140 248T330 242V264H0Z", 0)
    + `<g class="neon late">${shape("#ff7a2c", "M74 232Q62 196 86 170Q88 188 100 178Q96 206 112 232ZM218 232Q236 206 232 182Q242 190 246 168Q268 200 256 232ZM140 236Q132 214 148 196Q152 208 164 192Q184 212 176 236Z", 0)}${shape("#ffd76e", "M84 234Q78 212 88 196Q98 212 100 234ZM232 234Q236 214 244 202Q252 218 248 234ZM150 238Q148 222 160 212Q170 224 168 238Z", 0)}</g>`
    + `<g transform="translate(165 106) rotate(-7) scale(1.18)"><path d="M-100 -26A100 43 0 0 1 100 -26V26A100 43 0 0 1 -100 26Z" fill="#7a4710" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-90 -25A90 36 0 0 1 90 -25V20A90 36 0 0 0 -90 20Z" fill="#a8611a"/>${script(90, 36, -4, -1)}<path d="M-100 -26A100 43 0 0 0 100 -26V26A100 43 0 0 1 -100 26Z" fill="#f0ad2c"/><path d="M-100 -26A100 43 0 0 0 100 -26V-15A100 43 0 0 1 -100 -15Z" fill="#ffdc7d"/><path d="M-100 15A100 43 0 0 0 100 15V26A100 43 0 0 1 -100 26Z" fill="#c27a18"/><path d="M-100 -26A100 43 0 0 0 100 -26A100 43 0 0 0 -100 -26ZM-90 -25A90 35 0 0 1 90 -25A90 35 0 0 1 -90 -25Z" fill="#ffe79c" fill-rule="evenodd"/>${script(100, 43, 1, 1)}<path d="M-92 -8Q-86 6 -74 13V30Q-88 24 -93 12Z" fill="#fffbe2"/></g>`],
} as const;

export type RelicName = keyof typeof drawings;
export const relicNames = Object.keys(drawings) as RelicName[];
export const relic = (name: RelicName) => ({ box: drawings[name][0], art: drawings[name][1] });
