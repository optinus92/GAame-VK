import{a0 as C,a as x,s as b,a9 as M,x as E,ak as H,bV as j,bW as I,bL as T}from"./index-DqRyCOGQ.js";import{o as N,q as P}from"./battle-DXkQWsvz.js";function w(o,f=!1,n){const r=b.heroes[o],l=M(r),c=n?Math.ceil(100*(n[r.def.id]??1)):null,d=r.def.name+", уровень "+l+", ★"+r.stars+(n?", здоровье "+c+"%":"");return`<button type="button" class="squad-face" data-hero="${o}" title="${d}"
      aria-label="${f?"Убрать из отряда ":""}${d}" style="--star-color:var(--stars-${r.def.id})">
    <img class="squad-art" src="${E(o)}" alt="">
    <b>${l}</b><span>${"★".repeat(r.stars)}</span>
    ${n?'<i class="tower-hp" style="--health:'+c+'%"></i>':""}
    ${f?"":'<img class="squad-check" src="./assets/squad-check.png" alt="">'}
  </button>`}function D(o=null,f,n=null,r={}){if(document.getElementById("squad-dialog"))return;const l=o===null,c=C(),d=t=>n?.[b.heroes[t].def.id]!==0,e=x().filter(d),m=N.filter(([,,t])=>c.some(a=>t.includes(b.heroes[a].def.id))),s=document.createElement("dialog");s.id="squad-dialog",s.style.backgroundImage='url("./assets/squad-panel-bg.png")',s.setAttribute("aria-labelledby","squad-title"),s.innerHTML=`
    <header><h2 id="squad-title">Герои</h2><strong>${l?"Состав отряда":o.id+" · "+o.name}</strong>
      <span class="squad-count"></span></header>
    <button type="button" class="squad-close" aria-label="На карту">×</button>
    <nav aria-label="Роли героев">
      <button type="button" data-role="all" aria-pressed="true" autofocus><i>ALL</i>Все</button>
      ${m.map(([t,a])=>`<button type="button" data-role="${t}" aria-pressed="false">
        <img src="./assets/role-${t}.png" alt="">${a}</button>`).join("")}
    </nav>
    <div class="squad-grid">${c.map(t=>w(t,!1,n)).join("")}</div>
    <div class="squad-power">Мощь: <output></output></div>
    <footer>
      <img class="squad-beam" src="./assets/squad-dock-bar.png" alt="">
      <div class="squad-slots"></div>
      <button type="button" class="squad-fight"><img src="./assets/squad-fight-btn.png" alt="">В бой</button>
    </footer>`;const y=s.querySelector(".squad-grid"),A=s.querySelector(".squad-slots"),i=s.querySelector(".squad-fight");l&&(s.querySelector(".squad-close").setAttribute("aria-label","Отмена"),i.innerHTML='<img src="./assets/squad-check.png" alt="">Сохранить',i.style.fontSize="4cqh");let g,p=!1;const h=i.lastChild;function v(){const t=e.slice(),a=()=>s.open&&t.join()===e.join();return T(()=>{if(a())return P(r.stage??o,t,{...r,current:a})})}function $(){for(const t of y.children){const a=e.includes(Number(t.dataset.hero));t.setAttribute("aria-pressed",String(a)),t.disabled=!d(t.dataset.hero)||!a&&e.length===5,t.classList.toggle("tower-fallen",!d(t.dataset.hero))}A.innerHTML=e.map(t=>w(t,!0,n)).join("")+'<img src="./assets/squad-slot-empty.png" alt="Свободное место">'.repeat(5-e.length),s.querySelector("output").textContent=I(e),s.querySelector(".squad-count").textContent=e.length+" / 5",i.disabled=!e.length,!l&&e.length&&(h.textContent="В бой",g=v())}async function q(t){if(t&&!l){if(p||!e.length)return;p=!0,i.disabled=!0,h.textContent="Подготовка…";const a=await(g??v());if(H()||!s.open)return;if(!a){p=!1,i.disabled=!1,h.textContent="Повторить",g=null;return}}if(s.open&&(s.close(),s.remove(),!!e.length)){if(l){t&&j(e);return}t?f(e):!n&&e.join()!==x().join()&&j(e)}}s.oncancel=t=>{t.preventDefault(),q(!1)},s.onclick=t=>{const a=t.target.closest("button");if(!a||a.disabled)return;if(a===i)return q(!0);if(a.classList.contains("squad-close"))return q(!1);if(p)return;if(a.dataset.role){const L=m.find(([u])=>u===a.dataset.role)?.[2];for(const u of s.querySelectorAll("[data-role]"))u.setAttribute("aria-pressed",String(u===a));for(const u of y.children)u.hidden=!!L&&!L.includes(b.heroes[u.dataset.hero].def.id);return}const S=Number(a.dataset.hero),k=e.indexOf(S);k>=0?e.splice(k,1):e.length<5&&e.push(S),$()},$(),document.body.append(s),s.showModal()}export{D as openSquad};
