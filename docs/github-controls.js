const shell = document.querySelector('.site-shell');
const base = 'https://www.michaelrobinsonjr.com/';
const schools = {
 citadel:['The Citadel, Military College of South Carolina','THE CITADEL','citadel-bulldog-mark.png','Citadel Crest'],
 texas:['The University of Texas at Austin','TEXAS','texas-longhorn-mark.png','Longhorn'],
 louisville:['University of Louisville','LOUISVILLE','louisville-cardinal-mark.png','Cardinal'],
 rowan:['Rowan University','ROWAN','rowan-prof-mark.png','Profs Owl']
};
const tiles = [...document.querySelectorAll('.tc-school-tile')];
const schoolButtons = [...document.querySelectorAll('.theme-activate-btn')];
function setProgram(key){
 if (!schools[key] || !shell) return;
 shell.dataset.program = key;
 const [name,short,asset,hint] = schools[key];
 const crest = document.querySelector('.tc-crest-medallion');
 const img = crest?.querySelector('img');
 if(crest) crest.title = name;
 if(img){img.src=base+'assets/mascots/'+asset;img.alt=short+' mascot';img.className='mascot-img mascot-'+key;}
 const hintEl = document.querySelector('.tc-morph-hint, .morph-hint, .hero-morph-hint');
 if(hintEl) for(const child of hintEl.childNodes){if(child.nodeType===3&&child.textContent.includes('Move cursor across hero'))child.textContent=' Move cursor across hero to morph '+hint+', AI, Computer & </>'; }
 for(const t of tiles){const active=t.classList.contains('tc-school-'+key);t.classList.toggle('is-active',active);t.setAttribute('aria-pressed',String(active));}
 for(const b of schoolButtons){
  const active=Boolean(b.closest('.program-card--'+key));
  b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));b.textContent=active?'ACTIVE SCHOOL COLORS':'USE SCHOOL COLORS';
 }
}
function schoolKey(el){return Object.keys(schools).find(k=>el.classList.contains('tc-school-'+k)||el.closest('.program-card--'+k));}
for(const el of [...tiles,...schoolButtons])el.addEventListener('click',()=>setProgram(schoolKey(el)));
const expertise = [
 ['systems','SYSTEMS · RELIABILITY · SCALE','Build for the long run.','Architecture, migration, automation, and performance work that makes complex software easier to trust, evolve, and operate.',['Distributed systems','System migrations','Automation tooling','Performance optimization'],'SPREAD ARCHITECTURE'],
 ['ai','AI · MODELS · OPTIMIZATION','Turn intelligence into utility.','Graduate-level depth across learning systems, optimization, and evaluation, paired with the engineering judgment to connect models to real software.',['Reinforcement learning','Supervised learning','Optimization','Model evaluation'],'NEURAL READ OPTION'],
 ['data','DATA · PIPELINES · INSIGHT','Make the data dependable.','Practical experience across operational databases, analytical platforms, pipelines, and the reporting layer that teams use to make decisions.',['SQL Server','Snowflake','Power BI','DAX','ETL pipelines'],'PIPELINE TELEMETRY'],
 ['languages','LANGUAGES · TOOLS · DELIVERY','Choose the right tool.','A broad language toolkit built through years of shipping, modernizing, and maintaining software across generations of technology.',['Python','C#','VB.NET','Java','C++','SQL','JavaScript'],'FULL-ROSTER TOOLKIT'],
 ['leadership','STRATEGY · TEAMS · PRACTICE','Bridge strategy and engineering.','Technical direction, business awareness, clear standards, and hands-on mentorship that move products and people forward together.',['Technical strategy','System design','Agile / Scrum','Code reviews','Mentoring','CI/CD'],'THE CITADEL · L.E.A.D.E.R.S.']
];
const tabs=[...document.querySelectorAll('.playbook-tab')], panel=document.querySelector('#expertise-panel');
function showExpertise(index){
 if(!panel||!expertise[index])return;
 const [key,label,title,copy,skills,formation]=expertise[index];
 const tpl=document.getElementById('diagram-'+key);
 for(const [i,t] of tabs.entries()){
  const active=i===index;t.classList.toggle('is-active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;
  const marker=t.querySelector('.tab-indicator');if(marker)marker.textContent=active?'▶':'+';
 }
 panel.querySelector('.panel-label').textContent=label;
 panel.querySelector('h3').textContent=title;
 panel.querySelector('.panel-description').textContent=copy;
 const chips=panel.querySelector('.skill-chips');
 chips.replaceChildren(...skills.map((s,i)=>{const k=document.createElement('span');k.className='skill-chip';k.style.setProperty('--chip-i',i);k.textContent=s;return k;}));
 const viz=panel.querySelector('.chalkboard-viz');
 const active=viz.querySelector('.viz-svg,.leaders-viz,.leaders-star,.leadership-diagram');
 const chrome=viz.querySelector('.viz-chrome');
 if(chrome?.lastElementChild)chrome.lastElementChild.textContent=formation;
 viz.classList.toggle('chalkboard-viz--leaders',key==='leadership');
 viz.setAttribute('aria-hidden', String(key!=='leadership'));
 if(tpl){for(const node of [...viz.children])if(node!==chrome)node.remove();viz.append(tpl.content.cloneNode(true));}
 else if(active)active.remove();
}
tabs.forEach((t,i)=>{
 t.id='portfolio-tab-'+i;t.tabIndex=i? -1:0;t.setAttribute('aria-selected',String(i===0));
 t.addEventListener('click',()=>{showExpertise(i);panel?.setAttribute('aria-labelledby',t.id);});
 t.addEventListener('keydown',e=>{let next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,ArrowUp:(i+tabs.length-1)%tabs.length,ArrowDown:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(next!==undefined){e.preventDefault();tabs[next].click();tabs[next].focus();}});
});
if(tabs.length)panel?.setAttribute('aria-labelledby',tabs[0].id);
for(const b of document.querySelectorAll('button.nav-contact,button.btn-outline'))b.addEventListener('click',()=>{document.querySelector('#contact')?.scrollIntoView();history.replaceState(null,'','#contact');});
for(const b of document.querySelectorAll('button.portal-button'))b.addEventListener('click',()=>{location.href=base+'#contact';});
