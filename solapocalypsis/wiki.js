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

  /* 合成表：数据在 items.js，<div class="recipe" data-id="配方名"> 处渲染成游戏里的界面 */
  const S = window.SOLA;
  const slot = (ids, big, pin) => {
    let list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
    if (list.length > 1 && pin >= 0) list = [list[pin]];
    if (!list.length) return `<span class="slot${big ? " big" : ""}"></span>`;
    const inner = list.map((id, k) => {
      const it = S.item(id);
      const a = `data-n="${esc(it.name)}" data-m="${esc(it.mod)}"`;
      const img = `<img src="${it.icon}" alt="${esc(it.name)}" loading="lazy">${it.glint ? `<i class="gl" style="--ic:url(${it.icon})"></i>` : ""}`;
      const cls = `it${list.length > 1 ? " cyc" + (k ? "" : " on") : ""}`;
      return it.href ? `<a class="${cls}" href="${it.href}"${it.ns === "minecraft" ? ' target="_blank" rel="noopener"' : ""} ${a}>${img}</a>`
                     : `<span class="${cls}" ${a}>${img}</span>`;
    }).join("");
    return `<span class="slot${big ? " big" : ""}">${inner}</span>`;
  };
  /* pin：物品页上只显示这个物品对应的那一种颜色 */
  const recipeHTML = (key, pinId) => {
    const rc = S.RECIPES[key]; if (!rc) return "";
    const outs = Array.isArray(rc.out) ? rc.out : [rc.out];
    let pin = -1;
    if (pinId) [rc.out, ...(rc.r || rc.l || [])].forEach(c => { if (Array.isArray(c) && pin < 0) pin = c.findIndex(x => S.item(x).id === pinId); });
    const name = rc.name || S.item(outs[0]).name;
    const sl = (c, big) => slot(c, big, pin);
    let left;
    if (rc.smoke) left = `<span class="furn">${sl(rc.smoke)}<span class="fire"></span>${sl("smoker")}</span>`;
    else {
      const cells = rc.r || rc.l.concat(Array(9 - rc.l.length).fill(""));
      left = `<span class="grid">${cells.map(c => sl(c)).join("")}</span>`;
    }
    const tag = rc.smoke ? "烟熏炉" : rc.l ? "无序" : "";
    return `<div class="name">${esc(name)}${tag ? `<span class="tag">${tag}</span>` : ""}</div>
      <div class="mc">${left}<span class="arr"></span>${sl(rc.out, true)}</div>`
      + (rc.note ? `<div class="note">${esc(rc.note)}</div>` : "");
  };
  S.recipeHTML = recipeHTML;
  document.querySelectorAll(".recipe[data-id]").forEach(r => { r.innerHTML = recipeHTML(r.dataset.id, r.dataset.pin); });
  /* 「某种颜色」的格子每秒换一个，同一配方里同步换 */
  let tick = 0;
  setInterval(() => {
    tick++;
    document.querySelectorAll(".slot").forEach(s => {
      const c = s.querySelectorAll(".cyc"); if (c.length) c.forEach((e, k) => e.classList.toggle("on", k === tick % c.length));
    });
  }, 1200);
  /* 悬停提示：物品名 + 所属模组 */
  const tip = document.createElement("div"); tip.className = "mctip"; document.body.appendChild(tip);
  addEventListener("pointerover", e => {
    const t = e.target.closest && e.target.closest(".slot .it.on, .slot .it:not(.cyc)");
    if (!t || e.pointerType === "touch") { tip.style.display = "none"; return; }
    tip.innerHTML = `${esc(t.dataset.n)}<small>${esc(t.dataset.m)}</small>`; tip.style.display = "block";
  });
  addEventListener("scroll", () => { tip.style.display = "none"; }, { passive: true });
  addEventListener("pointermove", e => {
    if (tip.style.display !== "block") return;
    const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 6);
    tip.style.left = x + "px"; tip.style.top = (e.clientY - tip.offsetHeight - 10 < 0 ? e.clientY + 18 : e.clientY - tip.offsetHeight - 10) + "px";
  });

  /* 左栏目录（分组）+ 右栏本章内容 + 当前位置高亮 */
  const secs = [...document.querySelectorAll("main section")];
  let html = "", open = false;
  secs.forEach((s, i) => {
    if (s.dataset.g || !open) { html += (open ? "</ol>" : "") + (s.dataset.g ? `<div class="g">${esc(s.dataset.g)}</div>` : "") + "<ol>"; open = true; }
    html += `<li><a href="#${s.id}"><span class="n">${String(i).padStart(2, "0")}</span>${esc(s.dataset.t)}</a></li>`;
  });
  const ownToc = !$("#toc").children.length; // 物品页自己填好了左栏
  if (ownToc) $("#toc").innerHTML = html + "</ol>";
  const links = ownToc ? [...document.querySelectorAll("#toc a")] : [];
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
