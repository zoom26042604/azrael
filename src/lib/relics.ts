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
  platform: ["0 0 200 300", shape("#a8452c", "M104 58H184V300H104Z") + shape("#c25a38", "M104 58H122V300H104Z", 0) + line(Array.from({ length: 11 }, (_, i) => `M106 ${80 + i * 20}H182` + (i % 2 ? `M126 ${80 + i * 20}V${100 + i * 20}M162 ${80 + i * 20}V${100 + i * 20}` : `M144 ${80 + i * 20}V${100 + i * 20}`)).join(""), "#7d2e1c", 3) + shape("#e8d3a4", "M96 44H192V62H96Z") + shape("#e8d3a4", "M98 284H190V300H98Z")
    + line("M104 98H70M84 98V84", ink, 8) + disc(56, 62, 32, "#22383d") + disc(56, 62, 24, "#f6ecd9", 0) + line("M56 62V45M56 62L67 69M56 41V42M56 82V83M35 62H36M76 62H77", ink, 3.6) + disc(56, 62, 3, "#c4502f", 0)
    + `<path fill="#3a1710" opacity="0.55" d="M104 178Q122 226 104 288Z"/>` + line("M116 184Q132 230 116 284", "#ffc56e", 4) + line("M12 176H26L36 284H104M36 262H104", "#8fb0ad", 7) + disc(48, 290, 9, "#22383d", 4) + disc(48, 290, 2.6, "#8fb0ad", 0)
    + shape("#2f7f73", "M40 212H104V260H40Z") + line("M40 226H104M58 212V260", "#ffc24a", 5) + shape("#c37a2b", "M48 182H104V212H48Z") + line("M70 182V172H92V182", ink, 5) + shape("#dd4f36", "M56 180H70V218L63 212L56 218Z", 3.4)],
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
  dice: ["0 -44 330 264", shape("#241d3f", "M0 -44H330V200H0Z", 0) + disc(276, -6, 17, "#f6ecd9", 0) + shape("#fff6dc", "M24 24l3 3l-3 3l-3 -3ZM60 10l3 3l-3 3l-3 -3ZM206 14l3 3l-3 3l-3 -3ZM306 70l3 3l-3 3l-3 -3ZM12 70l3 3l-3 3l-3 -3Z", 0) + shape("#1a1530", "M0 176V108L34 78L62 112L78 96V176ZM330 176V96L300 72L262 110V176Z", 0)
    + shape("#5d5872", "M74 176V40H128V176Z") + shape("#77718e", "M108 176V40H128V176Z", 0) + shape("#5d5872", "M68 42V18H80V28H89V18H101V28H113V18H122V28H122V18H134V42Z") + line("M80 66H92M96 84H110M82 118H94M104 140H120M108 58H122", "#433f57", 3) + shape("#ffcf6b", "M94 104V90a7 7 0 0 1 14 0V104Z", 3) + shape("#5d5872", "M200 176V40H254V176Z") + shape("#77718e", "M234 176V40H254V176Z", 0) + shape("#5d5872", "M194 42V18H206V28H215V18H227V28H239V18H248V28H248V18H260V42Z") + line("M206 66H218M222 84H236M208 118H220M230 140H246M234 58H248", "#433f57", 3) + shape("#ffcf6b", "M220 104V90a7 7 0 0 1 14 0V104Z", 3) + shape("#5d5872", "M126 176V58H204V176Z") + shape("#77718e", "M126 58H204V68H126Z", 3) + shape("#120e24", "M138 176V112a27 27 0 0 1 54 0V176Z") + shape("#ffb04e", "M146 176V116a19 19 0 0 1 38 0V176Z", 0) + line("M152 104V146M165 98V146M178 104V146M140 120H190M140 136H190", "#2a2340", 4)
    + shape("#a8323f", "M152 66H178V96L165 88L152 96Z", 3) + `<g transform="translate(165 77) scale(.13)"><path d="M0 -62L54 -31V31L0 62L-54 31V-31Z" fill="#ffd37a"/><path d="M0 -36L34 24H-34Z" fill="#a8323f"/></g>`
    + shape("#2c3a2f", "M0 200Q40 168 110 172T230 170T330 178V220H0Z") + shape("#3f5a41", "M0 200Q40 168 110 172T230 170T330 178V184Q240 178 200 180T90 182T0 208Z", 0) + shape("#c08a55", "M146 176H184L206 220H120Z", 0)
    + shape("#2f7f73", "M12 200L46 142L84 200Z") + shape("#46a394", "M46 142L84 200H58Z", 0) + shape("#120e24", "M36 200L47 160L58 200Z", 0) + line("M46 142V132M12 200L4 206M84 200L92 206", ink, 3)
    + `<g class="neon late">${shape("#ff7a3c", "M106 200Q96 182 110 166Q114 176 120 156Q138 178 132 200Z", 3)}${shape("#ffd76e", "M112 200Q108 188 118 176Q128 188 125 200Z", 0)}</g>` + line("M98 206L138 198M100 198L136 207", "#7a4a2b", 7)
    + shape("#d9774a", "M142 206Q140 184 152 180Q166 184 164 206Z") + disc(152, 174, 8, "#e8b98c", 4) + shape("#8a3420", "M143 172Q144 160 154 162Q163 164 161 172Q152 168 143 172Z", 3) + line("M170 206L176 158", "#9fb0b0", 4) + line("M166 194L178 196", "#e3a24a", 4)
    + shape("#6f58b8", "M226 208Q224 176 238 170Q254 176 254 208Z") + disc(238, 166, 8, "#c98f6a", 4) + shape("#5a45a0", "M222 164Q230 158 233 140L250 128L245 158Q250 161 254 164Q238 170 222 164Z", 4) + line("M262 208V150", "#8a5a34", 5) + disc(262, 144, 6, "#59e3d2", 3)
    + `<g transform="translate(296 184) scale(.5)"><path d="M0 -62L54 -31V31L0 62L-54 31V-31Z" fill="#a8323f" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M0 -36L34 24H-34Z" fill="#e0606a"/><path d="M34 24L54 -31V31ZM34 24L54 31L0 62ZM34 24H-34L0 62Z" fill="#7d1d2c"/>${line("M0 -36L34 24H-34ZM0 -36V-62M0 -36L54 -31M0 -36L-54 -31M34 24L54 -31M34 24L54 31M34 24L0 62M-34 24L0 62M-34 24L-54 31M-34 24L-54 -31", "#ffd37a", 3)}</g>` + digits(296, 187, 14, "#fff1c9", "20")],
  noodles: ["0 0 330 390", shape("#0c1a24", "M10 14H320V378H10Z", 8) + shape("#2a1650", "M20 24H310V210H20Z", 0) + shape("#5a2378", "M20 104H310V210H20Z", 0) + shape("#a83a86", "M20 160H310V210H20Z", 0) + disc(232, 118, 46, "#ff8f6b", 0) + shape("#a83a86", "M186 122H280V127H186ZM188 138H278V144H188Z", 0)
    + shape("#1d1140", "M20 232V96H52V70H74V130H92V58H100V42H104V58H122V150H146V108H178V232ZM200 232V142H222V86H252V160H270V112H310V232Z", 0)
    + [[30, 110], [42, 126], [30, 142], [58, 84], [58, 104], [98, 72], [110, 90], [98, 108], [110, 126], [152, 122], [166, 138], [152, 154], [230, 100], [242, 118], [230, 136], [280, 126], [294, 142], [280, 158]].map(([x, y], n) => shape(["#59e3d2", "#ffd468", "#ff6fae"][n % 3], `M${x} ${y}h7v6h-7Z`, 0)).join("")
    + `<g transform="translate(168 78)">${shape("#ffcf3f", "M-26 4L-16 -8H10L24 2L28 10H-28Z", 3)}${shape("#59e3d2", "M-12 -5H7L14 2H-17Z", 0)}${line("M-20 14H-10M10 14H20", "#59e3d2", 4)}</g>` + line("M206 92H236", "#ff6b57", 3)
    + shape("#17303a", "M20 212H310V368H20Z", 0) + shape("#ffb04e", "M44 258H286V318H44Z", 4) + shape("#6b2d1c", "M52 262H278V274H52Z", 0) + [82, 126, 206, 250].map((x) => shape("#17303a", `M${x - 10} 318V300Q${x - 10} 284 ${x} 284T${x + 10} 300V318Z`, 0) + disc(x, 280, 8, "#17303a", 0)).join("")
    + Array.from({ length: 8 }, (_, n) => shape(n % 2 ? "#f6ecd9" : "#d6322f", `M${36 + n * 32} 240H${68 + n * 32}V262Q${52 + n * 32} 274 ${36 + n * 32} 262Z`, 3)).join("") + shape("#6b2d1c", "M34 316H296V332H34Z", 4) + shape("#4a1f16", "M44 332H286V368H44Z", 4)
    + [40, 290].map((x) => line(`M${x} 262V276`, ink, 3) + shape("#ff5a3c", `M${x - 11} 278H${x + 11}Q${x + 17} 290 ${x + 11} 302H${x - 11}Q${x - 17} 290 ${x - 11} 278Z`, 3)).join("")
    + shape("#0c1a24", "M62 190H268V240H62Z", 5) + `<g class="neon late">${glass("M78 230V202H88Q96 202 96 209T88 217H78M88 217L97 230M108 230L117 202L126 230M111 221H123M138 230V202L149 218L160 202V230M190 202H173V230H190M173 216H187M203 230V202L220 230V202", "#ff4f9a", 3.6)}${glass("M232 214H258Q257 230 245 230T232 214ZM238 208Q235 204 238 200M248 208Q245 204 248 200", "#59e3d2", 3)}</g>`
    + line("M30 340L26 356M302 346L298 362M176 28L170 48M300 40L294 60M36 40L30 60", "#8fd8e6", 2.4)],
  ring: ["-150 -122 300 242", shape("#3b5257", "M-128 72L-96 50H92L130 72L112 120H-116Z") + shape("#4f6b70", "M-128 72L-96 50H92L130 72L60 80L-40 76Z", 0) + line("M-60 88L-46 110M22 92L40 86L56 108M84 86L92 102", "#263a3e", 4)
    + `<ellipse cx="6" cy="68" rx="92" ry="12" fill="${ink}" opacity="0.45"/><clipPath id="ring-hole"><circle cx="0" cy="-24" r="76"/></clipPath><g clip-path="url(#ring-hole)">`
    + shape("#5d2130", "M-90 -110H90V60H-90Z", 0) + shape("#8f3130", "M-90 -46H90V60H-90Z", 0) + shape("#c4502f", "M-90 -14H90V60H-90Z", 0) + shape("#3a1522", "M-90 24L-58 4L-34 14L-6 -52H22L52 6L70 -4L90 10V60H-90Z", 0) + shape("#ff9d4a", "M-6 -52H22L15 -46L18 -20L11 -32L8 6L2 -34L-3 -24Z", 0) + `<path fill="#74303a" d="M-2 -60Q-20 -74 -4 -84Q-14 -100 10 -104Q34 -104 28 -88Q46 -80 28 -68Q24 -58 18 -58Z"/>`
    + shape("#1a0f1c", "M-90 40Q-50 18 -8 26T90 20V60H-90Z", 0) + shape("#1a0f1c", "M-46 28Q-45 8 -38 4Q-30 8 -29 28ZM-22 29Q-21 12 -15 9Q-8 12 -7 29Z", 0) + disc(-37.5, 1, 4.6, "#1a0f1c", 0) + disc(-14.5, 6.5, 4, "#1a0f1c", 0) + line("M-26 28V-2", "#1a0f1c", 2.6) + disc(-3, 17, 2.8, "#ffd76e", 0) + "</g>"
    + `<circle cx="0" cy="-24" r="83" fill="none" stroke="${ink}" stroke-width="27"/><circle cx="0" cy="-24" r="83" fill="none" stroke="#e8a030" stroke-width="18"/><circle cx="0" cy="-24" r="88" fill="none" stroke="#ffd37a" stroke-width="6"/><circle cx="0" cy="-24" r="76" fill="none" stroke="#a8651c" stroke-width="4"/>` + line("M-80 -60A88 88 0 0 1 -46 -99", "#fff6dc", 5)],
} as const;

export type RelicName = keyof typeof drawings;
export const relicNames = Object.keys(drawings) as RelicName[];
export const relic = (name: RelicName) => ({ box: drawings[name][0], art: drawings[name][1] });
