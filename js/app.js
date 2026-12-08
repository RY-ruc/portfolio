const P = window.PROJECTS;
let filter = 'All';
const $=s=>document.querySelector(s),nav=$('#nav'),main=$('#main'),box=$('#box');
function render(){
const i=P.findIndex(p=>'#'+p.id===location.hash),p=P[i];
nav.innerHTML=['All','Character','Environment'].map(c=>`<button aria-pressed="${!p&&c===filter}" data-f="${c}">${c}</button>`).join('');
if(!p){main.innerHTML='<div class="grid">'+P.filter(x=>filter==='All'||x.cat===filter).map(x=>`<a class="card" href="#${x.id}"><img src="${x.thumb}" alt="${x.title}"><span>${x.title}<small>${x.sub}</small></span></a>`).join('')+'</div>';return}
const art=p.sec.map(([h,rows])=>(h?`<h3>${h}</h3>`:'')+rows.map(r=>`<div class="row c${r.cols}">${r.imgs.map(s=>`<img src="${s}" alt="${p.title} ${h}">`).join('')}</div>`).join('')).join('');
const f=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:'';
const prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
main.innerHTML=`<div class="work"><div>${art}</div><aside><h1>${p.title}</h1><p>${p.sub}</p><dl>${f('프로젝트 기간',p.period)}${f('작업 시간',p.time)}${f('폴리곤',p.stats)}<dt>Software</dt><dd class="tags">${p.tools.map(t=>`<i>${t}</i>`).join('')}</dd></dl><div class="pager"><a href="#${prev.id}">← ${prev.title}</a><a href="#${next.id}">${next.title} →</a></div></aside></div>`;
}
nav.onclick=e=>{const f=e.target.dataset.f;if(!f)return;filter=f;if(location.hash&&location.hash!=='#home')location.hash='home';else render()};
main.onclick=e=>{if(e.target.matches('.row img')){box.firstChild.src=e.target.src;box.style.display='grid'}};
box.onclick=()=>box.style.display='none';
addEventListener('keydown',e=>{if(e.key==='Escape')box.click()});
addEventListener('hashchange',()=>{box.click();render();scrollTo(0,0)});render();
