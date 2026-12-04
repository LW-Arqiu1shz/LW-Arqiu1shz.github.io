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

  /* 顶栏右边：和主页一样的 QQ群 / MC百科 / GitHub（链接和群号改了要两边一起改） */
  const QQ_NUM = "640862688", QQ_URL = "https://qm.qq.com/q/yROES8nqxi";
  $("#themeBtn").insertAdjacentHTML("afterend", `
  <button class="icon-btn" id="qqBtn" type="button" title="加入 QQ 群" aria-label="加入 QQ 群">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>
    <span class="gh-text">QQ群</span>
  </button>
  <a class="icon-btn" href="https://center.mcmod.cn/188965/" target="_blank" rel="noopener" title="我的 MC百科主页" aria-label="MC百科">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2"/><path d="M8 7h7"/></svg>
    <span class="gh-text">MC百科</span>
  </a>
  <a class="icon-btn" href="https://github.com/LW-Arqiu1shz" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">
    <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
    <span class="gh-text">GitHub</span>
  </a>`);
  document.body.insertAdjacentHTML("beforeend", `
  <dialog class="log qq" id="qqDlg" aria-labelledby="qqTitle">
    <div class="log-head"><h3 id="qqTitle">💬 加入 QQ 群</h3><button class="log-x" id="qqX" type="button" aria-label="关闭">×</button></div>
    <div class="qq-body">
      <div class="qq-info">
        <p class="qq-name">Arqiu的模组工坊</p>
        <div class="qq-num">群号：<b id="qqNum">${QQ_NUM}</b>
          <button class="qq-copy" id="qqCopy" type="button" title="复制群号" aria-label="复制群号"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5V4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg></button><span class="qq-copied" id="qqCopied" aria-live="polite"></span>
        </div>
      </div>
      <img src="../img/qq-group.webp" width="940" height="940" alt="QQ群二维码" loading="lazy">
      <p>用 QQ 扫码，或者直接点下面的按钮~</p>
      <a class="btn primary" href="${QQ_URL}" target="_blank" rel="noopener">点击此处申请加入</a>
    </div>
  </dialog>`);
  const qdlg = $("#qqDlg");
  $("#qqBtn").onclick = () => qdlg.showModal();
  $("#qqX").onclick = () => qdlg.close();
  qdlg.addEventListener("click", e => { if (e.target === qdlg) qdlg.close(); });
  $("#qqCopy").onclick = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(QQ_NUM); ok = true; } catch (e) {
      const t = document.createElement("textarea"); t.value = QQ_NUM; qdlg.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (e2) {} t.remove();
    }
    const tip = $("#qqCopied"); tip.textContent = ok ? "已复制" : "复制失败";
    clearTimeout(tip._t); tip._t = setTimeout(() => tip.textContent = "", 1800);
  };

  /* 「阿秋的小仓库」回到主页时，停在这个模组的卡片上并闪一下（主页 index.html 认 #w-作品id） */
  $(".brand").href = "../#w-solapocalypsis";

  /* 顶栏左边：回到 WIKI 首页 */
  $(".brand").insertAdjacentHTML("afterend", `<a class="home-pill" href="./">回到WIKI首页</a>
  <label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="q" type="search" placeholder="搜索焚于烈日之下WIKI" autocomplete="off" aria-label="搜索"><kbd>/</kbd></label>`);

  /* 左栏：模组名，下面是物品图鉴 / 模组机制 / 游戏流程三栏。当前这一栏展开；别的栏的章节从那一页读出来 */
  const S = window.SOLA;
  const CATS = [["item", "物品图鉴", "item.html"], ["mech", "模组机制", "mechanics.html"], ["flow", "游戏流程", "flow.html"]];
  const curCat = document.body.dataset.cat;  /* 首页是 home，三栏都收起 */
  const itemId = new URLSearchParams(location.search).get("id");
  const sectionsOf = doc => [...doc.querySelectorAll("main section[data-t]")].map(s => ({ id: s.id, t: s.dataset.t, g: s.dataset.g }));
  const sectionList = (list, href) => {
    let h = "", open = false;
    list.forEach((s, i) => {
      if (s.g || !open) { h += (open ? "</ol>" : "") + (s.g ? `<div class="g">${esc(s.g)}</div>` : "") + "<ol>"; open = true; }
      h += `<li><a href="${href}#${s.id}" data-sec="${s.id}"><span class="n">${String(i).padStart(2, "0")}</span>${esc(s.t)}</a></li>`;
    });
    return h + (open ? "</ol>" : "");
  };
  const itemList = () => {
    const keys = Object.keys(S.PAGES), groups = [...new Set(keys.map(k => S.PAGES[k].group))];
    return `<ol><li><a href="item.html"${curCat === "item" && !itemId ? ' class="on"' : ""}>全部物品</a></li></ol>` +
      groups.map(g => `<div class="g">${esc(g)}</div><ol>` + keys.filter(k => S.PAGES[k].group === g).map(k => {
        const it = S.item(k);
        return `<li><a class="ic${curCat === "item" && itemId === it.path ? " on" : ""}" href="item.html?id=${it.path}"><img src="${it.icon}" alt="">${esc(it.name)}</a></li>`;
      }).join("") + "</ol>").join("");
  };
  $("#toc").innerHTML = `<a class="sb-mod" href="./">焚于烈日之下</a>` + CATS.map(([k, name, href]) =>
    `<details class="sb-cat" data-k="${k}"${k === curCat ? " open" : ""}><summary>${name}</summary><div class="sb-body">${
      k === "item" ? itemList() : k === curCat ? sectionList(sectionsOf(document), "") : ""}</div></details>`).join("");
  CATS.forEach(([k, , href]) => {
    if (k === "item" || k === curCat) return;
    fetch(href).then(r => r.text()).then(t => {
      $(`.sb-cat[data-k="${k}"] .sb-body`).innerHTML = sectionList(sectionsOf(new DOMParser().parseFromString(t, "text/html")), href);
    }).catch(() => {});
  });

  /* 顶栏搜索：三页的章节 + 全部物品 */
  MC.search($("#q"), CATS.filter(c => c[0] !== "item").map(c => ({ href: c[2], name: c[1] })),
    () => Object.keys(S.PAGES).map(k => { const it = S.item(k), p = S.PAGES[k];
      return { t: it.name, sub: "物品图鉴 · " + p.group, href: "item.html?id=" + it.path, icon: it.icon,
        body: [p.desc, ...(p.use || []), ...(p.facts || []).flat()].join(" ") }; }));

  /* 右栏本章内容 + 当前位置高亮（左栏当前页的章节也跟着亮） */
  const secs = [...document.querySelectorAll("main section")];
  const links = secs.map(s => document.querySelector(`#toc .sb-cat[data-k="${curCat}"] a[data-sec="${s.id}"]`));
  secs.forEach(s => s.querySelectorAll("h3").forEach((h, k) => { if (!h.id) h.id = `${s.id}-${k + 1}`; }));
  let cur = -1;
  const mark = () => {
    if (!secs.length) return;
    let i = 0;
    secs.forEach((s, k) => { if (s.getBoundingClientRect().top < 130) i = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = secs.length - 1;
    if (i !== cur) {
      cur = i;
      links.forEach((a, k) => a && a.classList.toggle("on", k === i));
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
  $("#toc").addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
})();
