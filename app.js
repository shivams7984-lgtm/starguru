const $=id=>document.getElementById(id);
function show(id){$(id).classList.remove('hidden')}function hide(id){$(id).classList.add('hidden')}
$('loginOpen').onclick=()=>show('loginModal');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{hide('loginModal');hide('adminModal')});
$('loginSubmit').onclick=()=>{$('loginMessage').textContent='Demo only. Secure sign-in is not connected yet.'};
$('loginOpen').addEventListener('contextmenu',e=>{e.preventDefault();show('adminModal');renderAds()});
async function loadScores(){
 $('matches').innerHTML='<div class="empty">Loading live scores…</div>';
 try{
  const r=await fetch('/api/live');const data=await r.json();
  if(!r.ok) throw new Error(data.error||'API unavailable');
  const list=data.data||data.matches||[];
  if(!list.length){$('matches').innerHTML='<div class="empty">No live matches returned by the provider right now.</div>';return}
  $('matches').innerHTML=list.map(m=>`<article class="match"><span class="status">● ${escapeHtml(m.status||'MATCH UPDATE')}</span><h3>${escapeHtml((m.teams||[]).join(' vs ')||m.name||'Cricket match')}</h3><p>${escapeHtml(m.score?.map(s=>`${s.inning||''} ${s.r||''}/${s.w||''} (${s.o||''})`).join(' · ')||'Score details unavailable')}</p><p>${escapeHtml(m.venue||'')}</p></article>`).join('');
  $('apiStatus').textContent='Scores provided by your configured CricketData API.';
 }catch(e){$('matches').innerHTML='<div class="empty">Live scores are not connected yet. Add CRICKETDATA_API_KEY in Vercel Environment Variables and redeploy.</div>';$('apiStatus').textContent=e.message}
}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('refresh').onclick=loadScores;
function getAds(){try{return JSON.parse(localStorage.getItem('starguru_ads')||'[]')}catch{return []}}
function renderAds(){
 const ads=getAds();$('adList').innerHTML=ads.length?ads.map((a,i)=>`<p>${escapeHtml(a.placement)} — ${escapeHtml(a.url)} <button class="outline" data-remove="${i}">Remove</button></p>`).join(''):'No ads saved in this browser.';
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const a=getAds();a.splice(+b.dataset.remove,1);localStorage.setItem('starguru_ads',JSON.stringify(a));renderAds();renderAdSlots()});
}
$('saveAd').onclick=()=>{const url=$('adImage').value.trim(),link=$('adLink').value.trim(),placement=$('adPlacement').value;if(!url){alert('Please enter an image URL');return}const ads=getAds();ads.push({url,link,placement});localStorage.setItem('starguru_ads',JSON.stringify(ads));$('adImage').value='';$('adLink').value='';renderAds();renderAdSlots()};
$('clearAds').onclick=()=>{localStorage.removeItem('starguru_ads');renderAds();renderAdSlots()};
function renderAdSlots(){['adTop','adMiddle'].forEach(id=>{const el=$(id),ad=getAds().find(a=>a.placement===id);if(!ad){el.innerHTML='<small>ADVERTISEMENT</small><span>Advertisement space</span>';return}el.innerHTML=`<small>ADVERTISEMENT</small><a href="${escapeHtml(ad.link||'#')}" target="_blank" rel="noopener"><img src="${escapeHtml(ad.url)}" alt="Advertisement"></a>`})}
renderAdSlots();loadScores();