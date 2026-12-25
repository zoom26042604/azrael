(() => {
  const root = document.documentElement;
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const now = new Date();
  const day = (now.getMonth() + 1) * 100 + now.getDate();
  const today = day >= 1221 || day < 320 ? "winter" : day < 621 ? "spring" : day < 922 ? "summer" : "autumn";
  const chosen = read("season");
  root.dataset.today = today;
  root.dataset.season = ["spring", "summer", "autumn", "winter"].includes(chosen) ? chosen : today;
  if (read("still") === "1") root.dataset.still = "";
})();
