import { releaseAzrael, wakeLostCat } from "./azrael";
import { filterProjects } from "./filter";
import { riseSmoke } from "./sky";
import { releaseSnitch } from "./snitch";
import { changeSeasons, followTheSky, letItFall } from "./season";
import { watchPause } from "./still";

const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

function followFloors() {
  const buttons = new Map(
    all<HTMLAnchorElement>(".panel [data-to]").map((button) => [button.dataset.to, button]),
  );
  if (buttons.size === 0) return;
  const floors = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        for (const [id, button] of buttons) {
          if (id === target.id) button.setAttribute("aria-current", "true");
          else button.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-50% 0px -49% 0px" },
  );
  for (const floor of all("[data-floor]")) floors.observe(floor);
}

let toastTimer = 0;
let opener: HTMLElement | undefined;
function hush(toast: HTMLElement) {
  clearTimeout(toastTimer);
  if (toast.contains(document.activeElement)) opener?.focus({ preventScroll: true });
  toast.classList.remove("up");
}
function linger(toast: HTMLElement) {
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => hush(toast), 8000);
}
function closeWords() {
  const toast = document.querySelector<HTMLElement>("[data-toast]");
  if (!toast) return;
  toast.querySelector("button")!.addEventListener("click", () => hush(toast));
  addEventListener("keydown", ({ key }) => {
    if (key === "Escape" && toast.classList.contains("up")) hush(toast);
  });
  for (const type of ["pointerenter", "focusin"])
    toast.addEventListener(type, () => clearTimeout(toastTimer));
  for (const type of ["pointerleave", "focusout"])
    toast.addEventListener(type, () => {
      if (toast.classList.contains("up")) linger(toast);
    });
}
function announce(toast: HTMLElement, text: string, more: string) {
  const count = document.createElement("span");
  count.textContent = more;
  if (document.activeElement instanceof HTMLElement && !toast.contains(document.activeElement))
    opener = document.activeElement;
  toast.querySelector("p")!.replaceChildren(text, ...(more ? [count] : []));
  toast.classList.add("up");
  linger(toast);
}

function findWinks() {
  const winks = all<HTMLButtonElement>("[data-wink]");
  const toast = document.querySelector<HTMLElement>("[data-toast]");
  if (!toast) return;
  for (const wink of winks) {
    wink.addEventListener("click", () => {
      wink.classList.add("seen");
      const found = winks.filter(({ classList }) => classList.contains("seen")).length;
      announce(
        toast,
        wink.dataset.wink ?? "",
        (toast.dataset.count ?? "")
          .replace("{n}", String(found))
          .replace("{total}", String(winks.length))
          .repeat(winks.length > 1 ? 1 : 0),
      );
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
    const say = (text = "", failed = false) => {
      status.textContent = text;
      status.classList.toggle("failed", failed);
    };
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
      }).then(
        (response) => response.status,
        () => 0,
      );
      button.disabled = false;
      if (code !== 204) {
        say(
          code === 429 ? card.dataset.many : code === 400 ? card.dataset.refused : card.dataset.failed,
          true,
        );
        status.scrollIntoView({ block: "nearest" });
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
    const copied = await navigator.clipboard?.writeText(copy.dataset.copy ?? "").then(
      () => true,
      () => false,
    );
    copy.textContent = (copied ? copy.dataset.done : copy.dataset.refused) ?? "";
  });
}

function openRooms() {
  const ignore = () => {};
  addEventListener("pagereveal", ({ viewTransition }) => viewTransition?.ready.catch(ignore));
  addEventListener("pageswap", ({ viewTransition, activation }) => {
    const slug =
      activation?.entry.url &&
      new URL(activation.entry.url).pathname.match(/\/(?:projets|projects)\/([^/]+)\/$/)?.[1];
    const cave = slug && document.querySelector<HTMLElement>(`[data-room="${slug}"] .cave`);
    viewTransition?.ready.catch(ignore);
    if (!viewTransition || !cave) return;
    cave.style.setProperty("view-transition-name", "room");
    const tidy = () => cave.style.removeProperty("view-transition-name");
    viewTransition.finished.then(tidy, tidy);
  });
}

filterProjects();
openRooms();
followFloors();
postCard();
findWinks();
closeWords();
watchPause();
changeSeasons();
letItFall();
followTheSky();
wakeLostCat();
riseSmoke();
releaseSnitch();
releaseAzrael((words) => {
  const toast = document.querySelector<HTMLElement>("[data-toast]");
  if (toast && words) announce(toast, words, "");
});
