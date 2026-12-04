(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* 深浅色：和主页共用 localStorage 的 theme */
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const isDark = () => document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const setTheme = t => { if (t) document.documentElement.dataset.theme = t; $("#themeBtn").innerHTML = isDark() ? sun : moon; };
  try { setTheme(localStorage.getItem("theme")); } catch(e) { setTheme(); }
  $("#themeBtn").onclick = () => { const t = isDark() ? "light" : "dark"; setTheme(t); try { localStorage.setItem("theme", t); } catch(e) {} };

  /* 合成表 */
  document.querySelectorAll(".recipe").forEach(r => {
    const cells = r.dataset.r ? r.dataset.r.split("|").flatMap(row => row.split(",")) : r.dataset.l.split(",");
    const grid = cells.map(c => c ? `<div class="cell">${esc(c)}</div>` : `<div class="cell e"></div>`).join("");
    r.innerHTML = `<div class="name">${esc(r.dataset.name)}${r.dataset.l ? "<span style='color:var(--faint);font-weight:400'>（无序）</span>" : ""}</div>
      <div class="row"><div class="grid">${grid}</div><div class="arrow">→</div><div class="out">${esc(r.dataset.out)}</div></div>`
      + (r.dataset.note ? `<div class="note">${esc(r.dataset.note)}</div>` : "");
  });

  /* 左栏目录（分组）+ 右栏本章内容 + 当前位置高亮 */
  const secs = [...document.querySelectorAll("main section")];
  let html = "", open = false;
  secs.forEach((s, i) => {
    if (s.dataset.g || !open) { html += (open ? "</ol>" : "") + (s.dataset.g ? `<div class="g">${esc(s.dataset.g)}</div>` : "") + "<ol>"; open = true; }
    html += `<li><a href="#${s.id}"><span class="n">${String(i).padStart(2, "0")}</span>${esc(s.dataset.t)}</a></li>`;
  });
  $("#toc").innerHTML = html + "</ol>";
  const links = [...document.querySelectorAll("#toc a")];
  secs.forEach(s => s.querySelectorAll("h3").forEach((h, k) => { if (!h.id) h.id = `${s.id}-${k + 1}`; }));
  let cur = -1;
  const mark = () => {
    let i = 0;
    secs.forEach((s, k) => { if (s.getBoundingClientRect().top < 130) i = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = secs.length - 1;
    if (i !== cur) {
      cur = i;
      links.forEach((a, k) => a.classList.toggle("on", k === i));
      const hs = [...secs[i].querySelectorAll("h3")];
      $("#outline").innerHTML = hs.length ? `<div class="h">本章内容</div>` + hs.map(h => `<a href="#${h.id}">${esc(h.textContent)}</a>`).join("") : "";
    }
    const hs = [...$("#outline").querySelectorAll("a")];
    let j = -1;
    hs.forEach((a, k) => { if (document.getElementById(a.hash.slice(1)).getBoundingClientRect().top < 130) j = k; });
    hs.forEach((a, k) => a.classList.toggle("on", k === j));
  };
  addEventListener("scroll", mark, { passive: true }); mark();
  const setOpen = o => { $("#toc").classList.toggle("open", o); $("#shade").classList.toggle("open", o); };
  $("#tocBtn").onclick = () => setOpen(!$("#toc").classList.contains("open"));
  $("#shade").onclick = () => setOpen(false);
  links.forEach(a => a.addEventListener("click", () => setOpen(false)));
})();
