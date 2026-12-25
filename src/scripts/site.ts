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

function hideCats() {
  const cats = all<HTMLButtonElement>("[data-cat]");
  const status = document.querySelector<HTMLElement>("[data-cat-status]");
  for (const cat of cats) {
    cat.addEventListener("click", () => {
      if (cat.classList.contains("found")) return;
      cat.classList.add("found");
      if (!status) return;
      const found = cats.filter(({ classList }) => classList.contains("found")).length;
      const text = found === cats.length ? status.dataset.done : status.dataset.found;
      status.textContent = (text ?? "").replace("{n}", String(found)).replace("{total}", String(cats.length));
    });
  }
}

function postCard() {
  const card = document.querySelector<HTMLFormElement>("[data-card]");
  card?.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(card);
    const text = [card.dataset.hello, "", String(fields.get("message")).trim(), "", String(fields.get("name")).trim()].join("\r\n");
    location.href = `mailto:${card.dataset.mail}?subject=${encodeURIComponent(card.dataset.subject ?? "")}&body=${encodeURIComponent(text)}`;
  });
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
