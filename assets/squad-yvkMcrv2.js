import{al as k,a as v,s as f,T as w,w as A,aI as $,aJ as j}from"./index-BJXBpv6M.js";import{o as I}from"./heroes-CkIeRMjN.js";function S(r,u=!1,n){const o=f.heroes[r],d=w(o),i=n?Math.ceil(100*(n[o.def.id]??1)):null,e=o.def.name+", уровень "+d+", ★"+o.stars+(n?", здоровье "+i+"%":"");return`<button type="button" class="squad-face" data-hero="${r}" title="${e}"
      aria-label="${u?"Убрать из отряда ":""}${e}" style="--star-color:var(--stars-${o.def.id})">
    <img class="squad-art" src="${A(r)}" alt="">
    <b>${d}</b><span>${"★".repeat(o.stars)}</span>
    ${n?'<i class="tower-hp" style="--health:'+i+'%"></i>':""}
    ${u?"":'<img class="squad-check" src="./assets/squad-check.png" alt="">'}
  </button>`}function H(r=null,u,n=null){if(document.getElementById("squad-dialog"))return;const o=r===null,d=k(),i=t=>n?.[f.heroes[t].def.id]!==0,e=v().filter(i),g=I.filter(([,,t])=>d.some(a=>t.includes(f.heroes[a].def.id))),s=document.createElement("dialog");s.id="squad-dialog",s.style.backgroundImage='url("./assets/squad-panel-bg.png")',s.setAttribute("aria-labelledby","squad-title"),s.innerHTML=`
    <header><h2 id="squad-title">Герои</h2><strong>${o?"Состав отряда":r.id+" · "+r.name}</strong>
      <span class="squad-count"></span></header>
    <button type="button" class="squad-close" aria-label="На карту">×</button>
    <nav aria-label="Роли героев">
      <button type="button" data-role="all" aria-pressed="true" autofocus><i>ALL</i>Все</button>
      ${g.map(([t,a])=>`<button type="button" data-role="${t}" aria-pressed="false">
        <img src="./assets/role-${t}.png" alt="">${a}</button>`).join("")}
    </nav>
    <div class="squad-grid">${d.map(t=>S(t,!1,n)).join("")}</div>
    <div class="squad-power">Мощь: <output></output></div>
    <footer>
      <img class="squad-beam" src="./assets/squad-dock-bar.png" alt="">
      <div class="squad-slots"></div>
      <button type="button" class="squad-fight"><img src="./assets/squad-fight-btn.png" alt="">В бой</button>
    </footer>`;const p=s.querySelector(".squad-grid"),L=s.querySelector(".squad-slots"),c=s.querySelector(".squad-fight");o&&(s.querySelector(".squad-close").setAttribute("aria-label","Отмена"),c.innerHTML='<img src="./assets/squad-check.png" alt="">Сохранить',c.style.fontSize="4cqh");function h(){for(const t of p.children){const a=e.includes(Number(t.dataset.hero));t.setAttribute("aria-pressed",String(a)),t.disabled=!i(t.dataset.hero)||!a&&e.length===5,t.classList.toggle("tower-fallen",!i(t.dataset.hero))}L.innerHTML=e.map(t=>S(t,!0,n)).join("")+'<img src="./assets/squad-slot-empty.png" alt="Свободное место">'.repeat(5-e.length),s.querySelector("output").textContent=j(e),s.querySelector(".squad-count").textContent=e.length+" / 5",c.disabled=!e.length}function b(t){if(s.open&&(s.close(),s.remove(),!!e.length)){if(o){t&&$(e);return}t?u(e):!n&&e.join()!==v().join()&&$(e)}}s.oncancel=t=>{t.preventDefault(),b(!1)},s.onclick=t=>{const a=t.target.closest("button");if(!a||a.disabled)return;if(a===c)return b(!0);if(a.classList.contains("squad-close"))return b(!1);if(a.dataset.role){const y=g.find(([l])=>l===a.dataset.role)?.[2];for(const l of s.querySelectorAll("[data-role]"))l.setAttribute("aria-pressed",String(l===a));for(const l of p.children)l.hidden=!!y&&!y.includes(f.heroes[l.dataset.hero].def.id);return}const q=Number(a.dataset.hero),m=e.indexOf(q);m>=0?e.splice(m,1):e.length<5&&e.push(q),h()},h(),document.body.append(s),s.showModal()}export{H as openSquad};
