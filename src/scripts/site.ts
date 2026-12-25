import { releaseAzrael, wakeHiddenCats } from "./azrael";
import { releaseSnitch } from "./snitch";
import { changeSeasons, followTheSky, letItFall } from "./season";
import { watchPause } from "./still";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

function lightRooms() {
  const rooms = all(".home [data-room]");
  if (calm || rooms.length === 0) return;
  const lights = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace("off", "on");
      lights.unobserve(target);
    }
  }, { rootMargin: "0px 0px -24% 0px", threshold: 0.2 });
  for (const room of rooms) {
    if (room.getBoundingClientRect().bottom < innerHeight * 0.7) continue;
    room.classList.add("off");
    lights.observe(room);
  }
}

function followFloors() {
  const buttons = new Map(all<HTMLAnchorElement>(".panel [data-to]").map((button) => [button.dataset.to, button]));
  if (buttons.size === 0) return;
  const floors = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      for (const [id, button] of buttons) {
        if (id === target.id) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "-50% 0px -49% 0px" });
  for (const floor of all("[data-floor]")) floors.observe(floor);
}

let toastTimer = 0;
function announce(toast: HTMLElement, text: string, more: string) {
  const count = document.createElement("span");
  count.textContent = more;
  toast.replaceChildren(text, ...(more ? [count] : []));
  toast.classList.add("up");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("up"), 6000);
}

function hideCats() {
  const cats = all<HTMLButtonElement>("button[data-cat]");
  const toast = document.querySelector<HTMLElement>("[data-toast]");
  for (const cat of cats) {
    cat.addEventListener("click", () => {
      if (cat.classList.contains("found")) return;
      cat.classList.add("found");
      if (!toast) return;
      const found = cats.filter(({ classList }) => classList.contains("found")).length;
      const text = (toast.dataset.cat ?? "").replace("{n}", String(found)).replace("{total}", String(cats.length));
      announce(toast, found === cats.length ? toast.dataset.cats ?? "" : text, found === cats.length ? text : "");
    });
  }
}

function findWinks() {
  const winks = all<HTMLButtonElement>("[data-wink]");
  const toast = document.querySelector<HTMLElement>("[data-toast]");
  if (!toast) return;
  for (const wink of winks) {
    wink.addEventListener("click", () => {
      wink.classList.add("seen");
      const found = winks.filter(({ classList }) => classList.contains("seen")).length;
      announce(toast, wink.dataset.wink ?? "", (toast.dataset.count ?? "").replace("{n}", String(found)).replace("{total}", String(winks.length)));
    });
  }
}

function postCard() {
  const card = document.querySelector<HTMLFormElement>("[data-card]");
  const status = document.querySelector<HTMLElement>("[data-card-status]");
  const posted = document.querySelector<HTMLElement>("[data-posted]");
  if (card && status && posted) {
    const help = status.textContent;
    const button = card.querySelector<HTMLButtonElement>("[type=submit]")!;
    const say = (text = "", failed = false) => { status.textContent = text; status.classList.toggle("failed", failed); };
    card.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      const fields = Object.fromEntries(new FormData(card));
      button.disabled = true;
      say(card.dataset.sending);
      const code = await fetch("/api/carte/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(20_000),
      }).then((response) => response.status, () => 0);
      button.disabled = false;
      if (code !== 204) {
        say(code === 429 ? card.dataset.many : code === 400 ? card.dataset.refused : card.dataset.failed, true);
        return;
      }
      posted.querySelector("[data-reply]")!.textContent = String(fields.email);
      card.classList.add("sent");
      posted.hidden = false;
      posted.focus({ preventScroll: true });
      say(help ?? "");
      card.reset();
    });
    posted.querySelector("[data-again]")!.addEventListener("click", () => {
      card.classList.remove("sent");
      posted.hidden = true;
      card.querySelector("textarea")!.focus();
    });
  }
  const copy = document.querySelector<HTMLButtonElement>("[data-copy]");
  copy?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(copy.dataset.copy ?? "");
    copy.textContent = copy.dataset.done ?? "";
  });
}

function openRooms() {
  addEventListener("pageswap", ({ viewTransition, activation }) => {
    const slug = activation?.entry.url && new URL(activation.entry.url).pathname.match(/\/(?:projets|projects)\/([^/]+)\/$/)?.[1];
    const cave = slug && document.querySelector<HTMLElement>(`[data-room="${slug}"] .cave`);
    if (!viewTransition || !cave) return;
    cave.style.setProperty("view-transition-name", "room");
    viewTransition.finished.finally(() => cave.style.removeProperty("view-transition-name"));
  });
}

openRooms();
lightRooms();
followFloors();
hideCats();
postCard();
findWinks();
watchPause();
changeSeasons();
letItFall();
followTheSky();
wakeHiddenCats();
releaseSnitch();
releaseAzrael();
