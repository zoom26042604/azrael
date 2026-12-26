import { still } from "./still";

const keys = ["theme", "year"] as const;
const everything = "all";
type Key = (typeof keys)[number];

export function filterProjects() {
  for (const zone of document.querySelectorAll<HTMLElement>("[data-filtered]")) {
    const picker = zone.querySelector<HTMLElement>("[data-picker]");
    if (!picker) continue;
    const buttons = [...picker.querySelectorAll<HTMLButtonElement>("[data-key]")];
    const entries = [...zone.querySelectorAll<HTMLElement>("[data-entry]")];
    const shelves = [...zone.querySelectorAll<HTMLElement>("[data-shelf]")];
    const count = picker.querySelector<HTMLElement>("[data-count]")!;
    const reset = picker.querySelector<HTMLButtonElement>("[data-reset]")!;
    const languages = document.querySelectorAll<HTMLAnchorElement>("a[hreflang]");
    const floors = [...document.querySelectorAll<HTMLElement>("[data-to]")];
    const chosen = { theme: "", year: "" };
    const usual = { theme: "", year: "" };
    for (const button of buttons)
      if (button.ariaPressed === "true") usual[button.dataset.key as Key] = button.dataset.value ?? "";

    const read = () => {
      const asked = new URLSearchParams(location.search);
      for (const key of keys) {
        const wanted = asked.get(key) === everything ? "" : asked.get(key);
        const known = buttons.some(({ dataset }) => dataset.key === key && dataset.value === wanted);
        chosen[key] = known ? wanted! : usual[key];
      }
    };

    const show = () => {
      for (const button of buttons) {
        const key = button.dataset.key as Key;
        button.setAttribute("aria-pressed", String(button.dataset.value === chosen[key]));
      }
      for (const entry of entries) {
        const themes = (entry.dataset.themes ?? "").split(" ");
        entry.hidden =
          (chosen.theme !== "" && !themes.includes(chosen.theme)) ||
          (chosen.year !== "" && entry.dataset.year !== chosen.year);
      }
      for (const shelf of shelves) shelf.hidden = !shelf.querySelector("[data-entry]:not([hidden])");
      zone.classList.toggle("sorted", chosen.theme !== "" || chosen.year !== "");
      for (const floor of floors)
        floor.hidden = Boolean(document.getElementById(floor.dataset.to ?? "")?.hidden);
      const total = entries.filter(({ hidden }) => !hidden).length;
      const { none = "", one = "", many = "" } = picker.dataset;
      count.textContent = total === 0 ? none : total === 1 ? one : many.replace("{n}", String(total));
      reset.hidden = !chosen.theme && !chosen.year;
      for (const link of languages) link.search = location.search;
    };
    const remember = () => {
      const url = new URL(location.href);
      for (const key of keys) {
        if (chosen[key] === usual[key]) url.searchParams.delete(key);
        else url.searchParams.set(key, chosen[key] || everything);
      }
      history.replaceState(history.state, "", url);
    };

    const settle = () => {
      if (still()) return;
      const rooms = entries.filter(({ hidden, className }) => !hidden && className.includes("room"));
      rooms.slice(0, 12).forEach((room, i) =>
        room.animate(
          [
            { transform: "translateY(2.4rem)", opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 380, delay: i * 45, easing: "cubic-bezier(.2, .8, .3, 1)", fill: "backwards" },
        ),
      );
    };
    for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-only]"))
      link.addEventListener("click", (event) => {
        event.preventDefault();
        chosen.theme = link.dataset.only ?? "";
        remember();
        show();
        document.getElementById("projets")?.scrollIntoView();
      });
    for (const button of buttons)
      button.addEventListener("click", () => {
        chosen[button.dataset.key as Key] = button.dataset.value ?? "";
        remember();
        show();
        settle();
      });
    reset.addEventListener("click", () => {
      chosen.theme = chosen.year = "";
      remember();
      show();
      buttons[0].focus();
    });
    addEventListener("popstate", () => {
      read();
      show();
    });
    picker.hidden = false;
    read();
    show();
  }
}
