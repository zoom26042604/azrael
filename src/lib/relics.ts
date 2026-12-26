import { broad } from "./land";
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
  return `<g class="flutter" transform-origin="100 74"><path fill="#a4e8cf" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" d="M${at(8, 70)}C${at(24, 34)} ${at(62, 8)} ${at(88, 16)}C${at(100, 22)} ${at(90, 50)} ${at(62, 62)}C${at(42, 70)} ${at(22, 74)} ${at(8, 74)}Z"/><path fill="#6fc9b4" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" d="M${at(9, 76)}C${at(30, 72)} ${at(58, 74)} ${at(66, 86)}C${at(68, 98)} ${at(46, 102)} ${at(30, 94)}C${at(20, 90)} ${at(12, 84)} ${at(9, 80)}Z"/><path fill="none" stroke="#2f7f78" stroke-width="2" stroke-linecap="round" d="M${at(14, 68)}Q${at(44, 34)} ${at(82, 24)}M${at(34, 47)}L${at(48, 60)}M${at(54, 34)}L${at(68, 50)}M${at(16, 80)}Q${at(38, 82)} ${at(56, 90)}"/></g>`;
};

const glass = (d: string, color: string, width: number) => line(d, color, width * 2.6).replace("<path", '<path opacity="0.28"') + line(d, color, width) + line(d, "#fffaf0", width * 0.32);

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
  eggs: ["0 0 320 210", shape("#8a5a30", "M18 178Q60 160 160 164T302 178L286 208H34Z") + line("M30 184L78 172M60 200L128 176M112 204L196 178M184 202L262 174M236 202L292 184M40 176L96 196M206 174L272 196", "#5a3421", 4) + line("M50 192L100 180M150 198L224 184M232 180L282 190", "#c79455", 3.4)
    + egg("egg-1", 56, 140, -14, 0.82, "#8c6a35", "#ecdcb4", "#d79f35") + egg("egg-2", 264, 140, 14, 0.82, "#123d33", "#2f7d62", "#c69248")
    + [1, -1].map((side) => `<g transform="translate(160 0) scale(${side} 1)">${shape("#b3372c", "M16 116C38 104 52 82 64 40C80 58 104 66 128 62C116 74 112 86 114 100C102 96 92 100 88 112C78 106 66 108 62 120C50 114 34 118 18 130Z", 4.5) + line("M20 120C44 106 58 84 65 46M62 116C70 98 92 78 122 66M88 108C92 98 102 88 116 78", "#7d1d1f", 3)}</g>`).join("")
    + shape("#d9503a", "M134 142C126 116 134 100 144 88C148 82 146 74 145 66C143 44 160 30 182 34C196 37 204 46 220 48C232 51 233 64 222 68C208 72 196 72 188 78C180 90 178 116 188 142Z") + shape("#ffd28a", "M154 142C146 120 152 104 162 92C168 84 174 80 186 78C178 92 176 116 184 142Z", 0) + line("M152 116H176M154 102H176M153 130H178", "#d99a4e", 3)
    + shape("#f6ecd9", "M152 44L130 16L154 24L170 34Z", 4) + shape("#d9d0b8", "M166 36L154 8L174 20L182 34Z", 4) + shape("#8f2520", "M144 74L130 70L143 88L128 90L136 106L122 112L133 126L144 94Z", 3)
    + disc(181, 50, 7.4, "#ffe066", 3.4) + shape(ink, "M180 44H183V56H180Z", 0) + disc(218, 55, 2.2, ink, 0) + line("M196 66Q210 67 224 63", ink, 3) + shape("#fffaf0", "M206 66L209 73L212 65.6ZM215 65.5L218 71L220.5 64Z", 0)
    + `<g>${shape("#ff7a3c", "M238 58C250 40 270 48 276 32C286 48 306 44 312 58C304 72 288 66 280 80C270 70 250 76 238 58Z", 4) + shape("#ffd76e", "M246 58C256 50 270 56 276 46C282 56 292 54 298 59C290 65 282 62 278 69C270 63 256 67 246 58Z", 0)}</g>`
    + shape("#3a2530", "M100 142L112 124L126 140L142 122L158 140L174 122L192 140L206 124L220 142C224 178 198 202 160 202S96 178 100 142Z") + shape("#5b3444", "M108 146L113 134L126 150L142 133L158 150V188C130 186 110 172 108 146Z", 0) + line("M118 166Q126 178 134 166M142 176Q150 188 158 176M166 166Q174 178 182 166M190 172Q197 182 204 170M150 158Q157 168 164 158", "#c8455a", 3)],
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
  dice: ["0 0 330 264", shape("#3a1f52", "M0 0H330V264H0Z", 0) + shape("#6b2c62", "M0 66Q90 52 180 66T330 58V264H0Z", 0) + shape("#b0455a", "M0 122Q100 108 200 122T330 114V264H0Z", 0) + shape("#f08a4b", "M0 166Q120 154 220 166T330 160V264H0Z", 0)
    + shape("#2a1636", "M0 264V190H14V168H22V152L31 136L40 152V168H48V186H66V174H76V186H88V158H94V140L106 118L118 140V158H124V188H146V176H158V188H176V170H184V154L194 138L204 154V170H212V190H236V178H248V190H262V160H268V146L279 128L290 146V160H296V188H330V264Z", 0) + [[29, 160], [103, 146], [103, 164], [192, 162], [277, 154], [277, 170], [10, 204], [70, 196], [150, 198]].map(([x, y]) => shape("#ffcf6b", `M${x} ${y}h6v9h-6Z`, 0)).join("")
    + line("M70 78C46 92 54 116 34 124S14 112 24 104M82 90C66 108 78 128 62 142S40 140 46 130M98 96C90 114 104 130 92 146M58 66C36 70 34 88 16 88S4 72 14 70", ink, 15) + line("M70 78C46 92 54 116 34 124S14 112 24 104M82 90C66 108 78 128 62 142S40 140 46 130M98 96C90 114 104 130 92 146M58 66C36 70 34 88 16 88S4 72 14 70", "#a75a8f", 7)
    + shape("#7b3f78", "M54 70C56 34 88 10 126 14C160 18 182 42 178 68C174 92 148 104 118 102C88 104 58 98 54 70Z") + shape("#9d5a90", "M62 62C68 36 94 20 126 22C152 26 170 42 170 60C150 40 96 40 62 62Z", 0) + line("M118 100C146 98 164 78 156 58C148 40 122 40 114 56C110 70 126 78 134 68M92 24Q84 56 98 100M70 42Q66 66 78 92", "#4d2450", 4)
    + shape("#4d2450", "M150 24L186 6L176 34ZM174 52L208 44L180 72Z", 4) + `<g class="neon late">${[[70, 64], [84, 72], [99, 78], [115, 82], [131, 83]].map(([x, y]) => disc(x, y, 5, "#7ff0d8", 3.4)).join("")}</g>`
    + `<g transform="translate(222 170)">${shape("#ffd76e", Array.from({ length: 16 }, (_, i) => { const at = (turn: number, r: number) => `${round(Math.cos(turn) * r)} ${round(Math.sin(turn) * r)}`; const a = (i / 16) * Math.PI * 2; return `M${at(a - 0.09, 78)}L${at(a, i % 2 ? 96 : 110)}L${at(a + 0.09, 78)}Z`; }).join(""), 0)}<path d="M0 -84L73 -42V42L0 84L-73 42V-42Z" fill="#b3272f" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M0 -84L73 -42L46 32L0 -48ZM0 -84L-73 -42L-46 32L0 -48Z" fill="#d5403f"/><path d="M0 -48L46 32H-46Z" fill="#ee6a55"/><path d="M46 32L73 -42V42ZM-46 32L-73 -42V42Z" fill="#96202c"/><path d="M46 32L73 42L0 84ZM-46 32L-73 42L0 84ZM46 32H-46L0 84Z" fill="#701726"/>${line("M0 -48L46 32H-46ZM0 -48V-84M0 -48L73 -42M0 -48L-73 -42M46 32L73 -42M46 32L73 42M46 32L0 84M-46 32L0 84M-46 32L-73 42M-46 32L-73 -42M0 -84L73 -42V42L0 84L-73 42V-42Z", "#ffd37a", 4)}</g>` + word(222, 192, 45, "#fff6dc", "20")],
  noodles: ["0 0 330 390", shape("#0c1a24", "M10 14H320V378H10Z", 8) + shape("#24124a", "M20 24H310V290H20Z", 0) + shape("#531f78", "M20 120H310V290H20Z", 0) + shape("#a5307f", "M20 196H310V290H20Z", 0) + disc(165, 218, 62, "#ff9a5c", 0) + shape("#a5307f", "M100 214H232V220H100ZM100 230H232V238H100ZM100 249H232V259H100Z", 0)
    + shape("#150c33", "M20 290V150H50V126H78V170H94V136H100V112H106V136H122V204H136V240H196V198H214V146H238V118H244V146H252V176H272V134H310V290Z", 0) + [[28, 164], [40, 178], [28, 196], [58, 140], [66, 160], [58, 186], [102, 150], [110, 172], [102, 194], [220, 160], [230, 184], [220, 206], [280, 148], [294, 166], [280, 190], [294, 210]].map(([x, y], n) => shape(["#59e3d2", "#ffe14a", "#ff6fae"][n % 3], `M${x} ${y}h8v6h-8Z`, 0)).join("")
    + shape("#ff4f9a", "M24 214H44V276H24Z", 3) + line("M30 224H38M34 224V238M30 246H38M30 254H38M30 264H38", "#fff0f6", 3) + shape("#59e3d2", "M282 222H304V268H282Z", 3) + line("M288 232H298M288 242H298M288 252H298M293 232V260", "#0c1a24", 3)
    + `<g class="year"><g fill="#59e3d2" transform="translate(-4 -2)"><use href="#year-2077"/></g><g fill="#ff3f7f" transform="translate(4 2)"><use href="#year-2077"/></g><g fill="#ffe81f"><text id="year-2077" x="165" y="110" font-size="100" text-anchor="middle">2077</text></g></g>` + shape("#24124a", "M20 74H128V78H20ZM196 93H310V96H196Z", 0)
    + shape("#101f2e", "M20 290H310V368H20Z", 0) + shape("#ff4f9a", "M20 290H310V294H20Z", 0) + line("M34 352H92M120 352H178M206 352H264", "#ffe14a", 4) + `<path fill="#59e3d2" opacity="0.4" d="M44 336H290L304 350H30Z"/>`
    + shape("#17303a", "M24 282H74V290H24Z", 3) + line("M48 290V300", ink, 5) + shape("#ffe81f", "M28 322L36 300L78 288L128 262L190 260L238 284L300 302L308 320L300 330H34Z") + shape("#d9b400", "M28 322L33 309L120 314H304L308 320L300 330H34Z", 0) + shape("#10222c", "M84 289L131 267L188 265L230 287L160 292Z", 4) + shape("#59e3d2", "M100 286L134 270H152L132 287ZM164 287L176 269L186 268L212 284Z", 0) + line("M146 293L138 318H214L232 290M244 298L284 306", ink, 3.2) + shape("#ff3b5c", "M33 303L62 299V304L32 309Z", 2.4) + shape("#59e3d2", "M268 304L303 309L305 314L270 310Z", 2.4) + shape("#17303a", "M106 296L122 294L116 308H104Z", 2.6)
    + [84, 252].map((x) => disc(x, 328, 22, "#111b22", 5) + disc(x, 328, 12, "#59e3d2", 3) + disc(x, 328, 4.5, "#111b22", 0)).join("") + `<g class="neon late">${line("M118 336H220", "#ff4f9a", 5)}</g>`],
  ring: ["0 0 330 264", shape("#2b0f1c", "M0 0H330V264H0Z", 0) + shape("#4f1822", "M40 264Q30 120 96 40Q165 -10 234 40Q300 120 290 264Z", 0) + shape("#7f2420", "M76 264Q70 150 118 88Q165 50 212 88Q260 150 254 264Z", 0) + shape("#1a0a14", "M0 0H70L52 34L58 70L34 112L40 160L18 206L24 264H0ZM330 0H262L278 38L270 74L296 118L288 166L312 210L304 264H330Z", 0)
    + shape("#e8501f", "M0 214Q40 200 84 212T170 208T252 214T330 204V264H0Z", 0) + shape("#ff9a3c", "M0 230Q50 218 104 230T206 226T330 224V264H0Z", 0) + shape("#ffd76e", "M0 248Q70 238 140 248T330 242V264H0Z", 0)
    + `<g class="neon late">${shape("#ff7a2c", "M74 232Q62 196 86 170Q88 188 100 178Q96 206 112 232ZM218 232Q236 206 232 182Q242 190 246 168Q268 200 256 232ZM140 236Q132 214 148 196Q152 208 164 192Q184 212 176 236Z", 0)}${shape("#ffd76e", "M84 234Q78 212 88 196Q98 212 100 234ZM232 234Q236 214 244 202Q252 218 248 234ZM150 238Q148 222 160 212Q170 224 168 238Z", 0)}</g>`
    + `<g transform="translate(165 106) rotate(-7) scale(1.18)"><path d="M-100 -26A100 43 0 0 1 100 -26V26A100 43 0 0 1 -100 26Z" fill="#7a4710" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-90 -25A90 36 0 0 1 90 -25V20A90 36 0 0 0 -90 20Z" fill="#a8611a"/>${script(90, 36, -4, -1)}<path d="M-100 -26A100 43 0 0 0 100 -26V26A100 43 0 0 1 -100 26Z" fill="#f0ad2c"/><path d="M-100 -26A100 43 0 0 0 100 -26V-15A100 43 0 0 1 -100 -15Z" fill="#ffdc7d"/><path d="M-100 15A100 43 0 0 0 100 15V26A100 43 0 0 1 -100 26Z" fill="#c27a18"/><path d="M-100 -26A100 43 0 0 0 100 -26A100 43 0 0 0 -100 -26ZM-90 -25A90 35 0 0 1 90 -25A90 35 0 0 1 -90 -25Z" fill="#ffe79c" fill-rule="evenodd"/>${script(100, 43, 1, 1)}<path d="M-92 -8Q-86 6 -74 13V30Q-88 24 -93 12Z" fill="#fffbe2"/></g>`],
} as const;

export type RelicName = keyof typeof drawings;
export const relicNames = Object.keys(drawings) as RelicName[];
export const relic = (name: RelicName) => ({ box: drawings[name][0], art: drawings[name][1] });
