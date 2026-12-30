// Shared by all samples: puts the visitor's business name (and city) on the page.
// Works from a link, for example  samples/plumber/?name=Joe's Plumbing&city=Dallas
(() => {
  const swap = (key, value) => {
    value = String(value || "").trim().slice(0, 40);
    document.querySelectorAll(`[data-${key}]`).forEach(e => {
      e.dataset.first ??= e.textContent;
      e.textContent = value || e.dataset.first;
    });
    if (key === "name" && value) document.title = value;
  };
  const q = new URLSearchParams(location.search);
  if (q.get("name")) swap("name", q.get("name"));
  if (q.get("city")) swap("city", q.get("city"));
  addEventListener("message", e => {
    if (e.origin !== location.origin || !e.data) return;
    if (typeof e.data.name === "string") swap("name", e.data.name);
    if (typeof e.data.city === "string") swap("city", e.data.city);
  });
  if (self !== top || location.hash === "#plain") document.documentElement.style.scrollbarWidth = "none";
  else {
    const note = document.createElement("p");
    note.append("This is a sample website by ");
    note.append(Object.assign(document.createElement("a"), {href: "../../", textContent: "HeyMySite"}), ". Details and prices are examples.");
    note.style.cssText = "margin:0;padding:10px 20px;background:#0E1B2A;color:#F4F7F5;font:15px/1.4 system-ui,sans-serif;text-align:center";
    note.querySelector("a").style.color = "#6FD6A9";
    document.body.prepend(note);
  }
})();
