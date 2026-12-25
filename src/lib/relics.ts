const ink = "#071a1f";
const shape = (fill: string, d: string, stroke = 5) => `<path fill="${fill}" d="${d}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="round"` : ""}/>`;
const line = (d: string, color = ink, width = 4) => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const disc = (x: number, y: number, r: number, fill: string, stroke = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${ink}" stroke-width="${stroke}"` : ""}/>`;
const word = (x: number, y: number, size: number, fill: string, text: string, name = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" class="${name}">${text}</text>`;

const sword = (angle: number, length: number, blade: string) => `<g transform="translate(150 236) rotate(${angle})">${shape(blade, `M-7 0V-${length - 16}L0 -${length}L7 -${length - 16}V0Z`, 4)}${shape("#8c5418", `M-20 -${length * 0.42}H20V-${length * 0.42 - 9}H-20Z`, 4)}</g>`;
const blades = [-74, 72, -60, 58, -46, 45, -33, 32, -20, 19, -7, 8].map((angle, i) => sword(angle, 150 + ((i * 37) % 62) + (6 - Math.abs(angle) / 13) * 9, ["#b4cbc7", "#8fb0ad", "#dbe6df"][i % 3])).join("");
const wing = "M150 92C140 56 116 30 70 12L78 40L48 34L62 58L30 60L62 78L52 92L98 92L126 106Z";

const drawings = {
  burrow: ["0 0 420 200", `<path class="mound" d="M0 200C36 92 118 36 218 34S394 96 420 200Z"/>`
    + shape("#b8482a", "M292 62V14H322V78Z") + `<path class="smoke" d="M306 4Q294 -10 308 -22T304 -48"/>`
    + disc(215, 134, 62, "#e9d3a9") + disc(215, 134, 49, "#2f8f6b") + line("M190 92V176M215 85V183M240 92V176", "#1d6a4e") + disc(215, 134, 7, "#ffb45a", 4)
    + [104, 326].map((x) => disc(x, 152, 24, "#e9d3a9") + disc(x, 152, 15, "#ffd28a", 4) + line(`M${x - 14} 152H${x + 14}M${x} 138V166`)).join("")
    + shape("#e9d3a9", "M180 200L190 188H242L254 200Z", 4) + line("M30 200V168M52 200V160M22 180H60M368 200V160M392 200V170M360 180H398", "#8c5418", 6)],
  watcher: ["0 0 170 300", `<g class="ghost"><path d="M0 300L52 190L64 200L70 78L54 20L76 48L85 56L94 48L116 20L100 78L106 200L118 190L170 300Z"/></g><g class="eye"><path fill="#ff7a2c" d="M57 38Q85 12 113 38Q85 64 57 38Z"/><path fill="${ink}" d="M85 22Q92 38 85 54Q78 38 85 22Z"/></g>`],
  school: ["0 0 340 280", `<g class="ghost"><path d="M0 280L34 226L60 214V150H52L74 96L96 150H90V176H122V112H112L142 34L172 112H162V166H196V132H188L208 84L228 132H220V178H252V128H244L268 66L292 128H284V212L312 230L340 280Z"/><path d="M140 36V10H164L156 18L164 26H142Z"/></g><path class="lit" d="M70 160h9v16h-9zM137 124h10v18h-10zM137 152h10v14h-10zM204 142h8v14h-8zM263 140h10v16h-10zM263 168h10v16h-10zM104 188h9v14h-9zM178 180h9v14h-9zM204 190h9v14h-9zM234 192h9v14h-9zM137 190h10v18h-10z"/>`],
  dragon: ["0 0 300 170", `<g class="flap"><path fill="#0b3036" d="${wing}" transform="translate(24 -4)"/></g><path fill="${ink}" d="M2 128C36 112 62 118 92 108C124 96 156 88 190 92C212 94 222 80 236 66L232 50L244 58L254 46L256 60L284 68L298 80L276 84L262 82C254 104 236 120 208 122C188 124 176 130 168 144L160 126C130 122 96 126 62 134L22 138L8 150Z"/><circle cx="264" cy="68" r="3" fill="#ffb45a"/><g class="flap"><path fill="${ink}" d="${wing}"/></g>`],
  platform: ["0 0 330 300", shape("#b8482a", "M150 0H330V300H150Z") + line("M150 40H330M150 80H330M150 120H330M150 160H330M150 200H330M150 240H330M150 280H330M200 0V40M270 0V40M236 40V80M300 40V80M200 80V120M270 80V120M236 120V160M300 120V160M200 160V200M270 160V200M236 200V240M300 200V240M200 240V280M270 240V280", "#8a3219")
    + shape("#f6ecd9", "M172 48H312V122H172Z") + word(242, 104, 58, "#8f2222", "9 ¾")
    + shape("#6f4128", "M54 176H150V232H54Z") + shape("#c37a2b", "M70 132H150V176H70Z") + line("M100 132V176M54 204H150", "#e9d3a9", 5)
    + shape("#b4cbc7", "M84 132V98a22 22 0 0 1 44 0V132Z") + shape("#f6ecd9", "M94 132V110a12 12 0 0 1 24 0V132Z", 4) + disc(101, 111, 3, ink, 0) + disc(111, 111, 3, ink, 0)
    + line("M22 150L44 244H150M34 150H12", "#b4cbc7", 8) + disc(66, 266, 18, "#0f3d43") + disc(130, 266, 18, "#0f3d43") + shape("#071a1f", "M0 284H330V300H0Z", 0)],
  throne: ["0 -20 300 340", blades + shape("#4b6c6e", "M70 210L88 118H212L230 210Z") + line("M108 206V126M130 206V122M152 206V122M174 206V122M196 206V126", "#8fb0ad", 5) + shape("#57797a", "M44 208H256V244H44Z") + shape("#3a5659", "M58 244H242V300H58Z") + line("M86 298V248M116 298V248M150 298V248M184 298V248M214 298V248", "#7fa09e", 5) + shape("#8fb0ad", "M30 176L42 160H66V244H44V208ZM270 176L258 160H234V244H256V208Z") + shape("#071a1f", "M14 300H286L300 320H0Z", 0)],
  helmet: ["0 0 300 260", shape("#57797a", "M40 260L58 186L104 164H206L250 190L268 260Z") + line("M82 200L96 238M104 196L118 240M128 196L140 236", "#0f3a40", 7)
    + shape("#f6ecd9", "M92 92C52 92 28 66 26 20C44 46 64 56 100 58ZM210 92C250 92 274 66 276 20C258 46 238 56 202 58Z") + shape("#8fb0ad", "M88 164V104C88 60 116 34 151 34S214 60 214 104V164H178V118H124V164Z") + shape("#c37a2b", "M80 92H222V112H80Z") + shape("#57797a", "M142 34H160V146H142Z")
    + line("M284 128L214 214", "#8c5418", 8) + shape("#ff7a5c", "M288 104L300 120L280 142L268 128Z", 4)],
  jar: ["0 0 300 260", shape("#1f6f6d", "M40 60H160V228C160 244 150 252 136 252H64C50 252 40 244 40 228Z") + shape("#7fcbb4", "M46 104H154V228C154 240 146 246 136 246H64C54 246 46 240 46 228Z", 0) + shape("#c37a2b", "M52 22H148V60H52Z")
    + `<g class="swim">${shape("#b9789a", "M66 164C62 136 84 122 108 130C134 138 136 168 114 180C98 188 92 204 104 224C78 214 74 196 78 184C70 180 67 173 66 164Z")}${disc(94, 152, 9, "#ffd28a", 4)}${disc(96, 152, 3, ink, 0)}${line("M70 170L54 178M72 180L58 194M80 188L70 206", "#b9789a", 6)}</g>`
    + line("M56 78V214", "#d7f3e6", 6) + disc(136, 124, 5, "#d7f3e6", 0) + disc(128, 108, 3, "#d7f3e6", 0)
    + shape("#db5421", "M236 150L288 180V234L236 260L184 234V180Z") + shape("#ff7a5c", "M236 172L268 228H204Z", 4) + line("M236 150V172M288 180L268 228M184 180L204 228M236 172L288 180M236 172L184 180M204 228L236 260L268 228", ink, 4) + word(236, 222, 28, "#f6ecd9", "20")],
  noodles: ["0 0 440 280", `<path fill="#0f3d43" d="M0 280V120H46V70H92V150H124V40H176V120H300V56H352V130H384V90H440V280Z"/><path fill="#ffd28a" d="M14 140h10v8h-10zM14 168h10v8h-10zM60 92h9v9h-9zM60 126h9v9h-9zM140 60h9v9h-9zM140 88h9v9h-9zM318 78h9v9h-9zM318 108h9v9h-9zM404 112h10v8h-10zM404 144h10v8h-10z"/>`
    + shape(ink, "M96 104H344V276H96Z", 0) + `<g class="neon">${line("M108 116H332V264H108Z", "#ff5fa2", 6)}${word(220, 166, 48, "#a4e8cf", "RAMEN")}${line("M168 200H272C270 232 250 246 220 246S170 232 168 200Z", "#ffb45a", 7)}${line("M190 192Q200 180 192 172M220 192Q230 180 222 172M250 192Q260 180 252 172", "#ff5fa2", 5)}${line("M262 200L306 172M270 206L314 184", "#a4e8cf", 5)}</g>` + `<g class="glider">${shape("#db5421", "M360 34L380 18H414L432 34L426 46H366Z", 4)}<path fill="#a4e8cf" d="M382 24H396V33H374ZM400 24H412L420 33H400Z"/></g>`],
  ring: ["0 0 220 170", `<g class="fire">${shape("#db5421", "M20 170C4 132 40 116 38 84C62 100 60 116 72 112C78 90 98 84 96 58C126 76 122 104 138 104C146 92 144 84 154 74C170 98 212 124 200 170Z")}<path fill="#ffb45a" d="M58 170C48 146 78 138 80 120C100 130 104 116 112 104C128 124 120 138 142 134C156 146 164 156 160 170Z"/></g>`
    + `<ellipse cx="112" cy="96" rx="58" ry="26" fill="none" stroke="${ink}" stroke-width="28"/><ellipse cx="112" cy="96" rx="58" ry="26" fill="none" stroke="#ffc24a" stroke-width="18"/><path fill="none" stroke="#a83c1a" stroke-width="4" stroke-linecap="round" d="M66 116Q72 108 78 118M86 122Q92 112 98 124M106 124Q112 114 118 124M126 123Q132 113 138 120M146 117Q152 108 158 111"/>`],
} as const;

export type RelicName = keyof typeof drawings;
export const relicNames = Object.keys(drawings) as RelicName[];
export const relic = (name: RelicName) => ({ box: drawings[name][0], art: drawings[name][1] });
