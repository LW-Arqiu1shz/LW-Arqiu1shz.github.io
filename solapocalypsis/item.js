/* 物品页：item.html?id=<物品 id>；不带 id 时列出全部物品。数据在 items.js */
(() => {
  const S = window.SOLA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const keys = Object.keys(S.PAGES);
  const groups = [...new Set(keys.map(k => S.PAGES[k].group))];
  const id = new URLSearchParams(location.search).get("id");
  const cur = id && S.PAGES["s:" + id] ? S.item("s:" + id) : null;

  /* 左栏：按分组列出全部物品 */
  document.getElementById("toc").innerHTML = `<ol><li><a href="item.html"${cur ? "" : ' class="on"'}>全部物品</a></li></ol>` +
    groups.map(g => `<div class="g">${esc(g)}</div><ol>` + keys.filter(k => S.PAGES[k].group === g).map(k => {
      const it = S.item(k);
      return `<li><a class="ic${cur && cur.key === k ? " on" : ""}" href="${it.href}"><img src="${it.icon}" alt="">${esc(it.name)}</a></li>`;
    }).join("") + "</ol>").join("");

  const footer = `<footer>焚于烈日之下 · Solapocalypsis — <a href="../">阿秋的小仓库</a></footer>`;
  const page = document.getElementById("page");

  if (!cur) {
    document.title = "物品 · 焚于烈日之下攻略 - 阿秋的小仓库";
    page.innerHTML = `<section id="all" data-t="全部物品"><h2>全部物品</h2>
      <p class="sub">焚于烈日之下的物品。合成表里的原版物品点一下会跳到 Minecraft Wiki。</p>` +
      groups.map(g => `<h3>${esc(g)}</h3><div class="itemgrid">` + keys.filter(k => S.PAGES[k].group === g).map(k => {
        const it = S.item(k);
        return `<a class="itemcard" href="${it.href}"><span class="slot"><span class="it"><img src="${it.icon}" alt=""></span></span><span>${esc(it.name)}</span></a>`;
      }).join("") + "</div>").join("") + `</section>` + footer;
    return;
  }

  const p = cur.page;
  document.title = `${cur.name} · 焚于烈日之下攻略 - 阿秋的小仓库`;
  const outs = rc => Array.isArray(rc.out) ? rc.out : [rc.out];
  const ins = rc => (rc.r || rc.l || [rc.smoke]).flat().filter(Boolean);
  const full = x => S.item(x).id;
  const made = Object.keys(S.RECIPES).filter(k => outs(S.RECIPES[k]).some(o => full(o) === cur.id));
  const used = Object.keys(S.RECIPES).filter(k => !made.includes(k) && ins(S.RECIPES[k]).some(o => full(o) === cur.id));
  const list = a => a && a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const recipes = ks => ks.length ? `<div class="recipes">${ks.map(k => `<div class="recipe" data-id="${k}" data-pin="${cur.id}"></div>`).join("")}</div>` : "";
  const links = [p.sec && `<a href="mechanics.html#${p.sec}">游戏机制</a>`, p.flow && `<a href="./#${p.flow}">游戏流程</a>`].filter(Boolean);

  let body = "";
  if (made.length || p.get) body += `<h3>获取</h3>${list(p.get)}${recipes(made)}`;
  if (p.use) body += `<h3>用途</h3>${list(p.use)}`;
  if (used.length) body += `<h3>用来合成</h3>${recipes(used)}`;
  if (links.length) body += `<h3>相关</h3><p>在${links.join("、")}里查看。</p>`;

  page.innerHTML = `<section id="item" data-t="${esc(cur.name)}">
    <div class="infobox"${p.color ? ` style="--c:${p.color}"` : ""}>
      <span class="slot big"><span class="it"><img src="${cur.icon}" alt="${esc(cur.name)}"></span></span>
      <div class="meta">
        <h2>${esc(cur.name)}</h2>
        <code>${esc(cur.id)}</code>
        <p>${esc(p.desc)}</p>
        ${p.facts ? `<table class="facts">${p.facts.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table>` : ""}
      </div>
    </div>
    ${body}
  </section>` + footer;
})();
