document.addEventListener("DOMContentLoaded",()=>{
 const $=id=>document.getElementById(id);
 const state={view:"overview",licenses:[
  {id:1,name:"Jordan Taylor",email:"jordan@example.test",product:"License Shield Pro",key:"LSH-7K2M-9Q4P-3X8N",status:"active",expires:"18 Nov 2027",days:322},
  {id:2,name:"Morgan Reed",email:"morgan@example.test",product:"Studio Toolkit",key:"LSH-4B8D-2R6T-9W1C",status:"active",expires:"04 Mar 2027",days:63},
  {id:3,name:"Casey Morgan",email:"casey@example.test",product:"Publisher Suite",key:"LSH-9P3F-6H2J-8M5Q",status:"expired",expires:"12 Dec 2026",days:-9},
  {id:4,name:"Taylor Quinn",email:"taylor@example.test",product:"License Shield Pro",key:"LSH-2N7V-5C9K-4D1A",status:"revoked",expires:"30 Sep 2027",days:273},
  {id:5,name:"Riley Parker",email:"riley@example.test",product:"Studio Toolkit",key:"LSH-6T1X-8Q4L-3B7P",status:"active",expires:"21 Jan 2028",days:386}
 ],activations:[
  {device:"Windows 11 · Desktop",customer:"Jordan Taylor",key:"LSH-7K2M-9Q4P-3X8N",when:"Today · 09:42",active:true},
  {device:"macOS · MacBook Pro",customer:"Morgan Reed",key:"LSH-4B8D-2R6T-9W1C",when:"Yesterday · 16:18",active:true},
  {device:"Windows 10 · Laptop",customer:"Jordan Taylor",key:"LSH-7K2M-9Q4P-3X8N",when:"28 Dec · 11:06",active:true},
  {device:"Linux · Workstation",customer:"Casey Morgan",key:"LSH-9P3F-6H2J-8M5Q",when:"12 Dec · 08:31",active:false}
 ],nextId:6,selected:null};
 const key=()=> "LSH-"+Array.from({length:3},()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join("")).join("-");
 const badge=s=>'<span class="ls-status '+s+'">'+s+'</span>';
 const cell=l=>'<td><div class="ls-customer-cell"><b>'+escapeHtml(l.name)+'</b><small>'+escapeHtml(l.key)+'</small></div></td><td>'+escapeHtml(l.product)+'</td><td>'+badge(l.status)+'</td><td>'+l.expires+'</td>';
 const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function counts(){const active=state.licenses.filter(x=>x.status==="active").length;const revoked=state.licenses.filter(x=>x.status==="revoked").length;$("ls-total").textContent=248+(state.licenses.length-5);$("ls-active").textContent=196+(active-3);$("ls-revoked").textContent=8+(revoked-1);$("ls-activations").textContent=372+(state.activations.length-4); }
 function renderRecent(){ $("ls-recent").innerHTML=state.licenses.slice(0,4).map(l=>'<tr>'+cell(l)+'</tr>').join(""); }
 function renderLicenses(){const q=($("ls-search")?.value||"").toLowerCase();const filter=$("ls-filter")?.value||"all";const rows=state.licenses.filter(l=>(filter==="all"||l.status===filter)&&[l.name,l.email,l.product,l.key].some(v=>v.toLowerCase().includes(q)));$("ls-all").innerHTML=rows.length?rows.map(l=>'<tr>'+cell(l)+'<td><button class="ls-row-action" data-select="'+l.id+'">Details</button></td></tr>').join(""):'<tr><td colspan="5"><div class="ls-empty">No sample licences match your search.</div></td></tr>'; }
 function renderActivations(){ $("ls-activation-list").innerHTML=state.activations.map(a=>'<div class="ls-activation"><span class="ls-device-icon">⌘</span><div><b>'+escapeHtml(a.device)+'</b><small>'+escapeHtml(a.customer)+' · '+escapeHtml(a.key)+'</small></div><time>'+(a.active?'ACTIVE · ':'INACTIVE · ')+a.when+'</time></div>').join(""); }
 function render(){counts();renderRecent();renderLicenses();renderActivations();if(state.selected)showDetail(state.selected);}
 function setView(v){state.view=v;document.querySelectorAll(".ls-nav").forEach(b=>b.classList.toggle("active",b.dataset.view===v));document.querySelectorAll(".ls-view").forEach(el=>el.classList.toggle("active",el.id==="ls-"+v));}
 document.querySelectorAll(".ls-nav").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
 document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.viewLink)));
 function openModal(){ $("ls-modal").hidden=false;$("ls-customer").focus(); }
 function closeModal(){ $("ls-modal").hidden=true; }
 document.querySelectorAll("[data-open-issue]").forEach(b=>b.addEventListener("click",openModal));
 $("ls-modal-close").addEventListener("click",closeModal);
 $("ls-modal").addEventListener("click",e=>{if(e.target===$("ls-modal"))closeModal();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
 $("ls-issue-form").addEventListener("submit",e=>{e.preventDefault();const name=$("ls-customer").value.trim();if(!name)return;const term=Number($("ls-term").value);const d=new Date();if(term)d.setDate(d.getDate()+term);const exp=term?d.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"Perpetual";const l={id:state.nextId++,name,email:"demo-customer@example.test",product:$("ls-product").value,key:key(),status:"active",expires:exp,days:term||9999};state.licenses.unshift(l);closeModal();$("ls-issue-form").reset();setView("licenses");render();showDetail(l.id);});
 $("ls-search").addEventListener("input",renderLicenses);$("ls-filter").addEventListener("change",renderLicenses);
 $("ls-all").addEventListener("click",e=>{const b=e.target.closest("[data-select]");if(b){state.selected=Number(b.dataset.select);showDetail(state.selected);}});
 function showDetail(id){const l=state.licenses.find(x=>x.id===id);if(!l)return;const box=$("ls-detail");box.hidden=false;box.innerHTML='<h4>'+escapeHtml(l.name)+' · '+escapeHtml(l.product)+'</h4><p>'+escapeHtml(l.email)+' · '+escapeHtml(l.key)+' · Expires '+l.expires+'</p><div class="ls-detail-actions">'+(l.status==="active"?'<button class="ls-secondary danger" data-revoke="'+l.id+'">Revoke licence</button>':'<button class="ls-secondary" disabled>Access '+l.status+'</button>')+'<button class="ls-secondary" data-copy="'+l.key+'">Copy sample key</button><button class="ls-secondary" data-close-detail>Close</button></div>';}
 $("ls-detail").addEventListener("click",e=>{const revoke=e.target.closest("[data-revoke]");if(revoke){const l=state.licenses.find(x=>x.id===Number(revoke.dataset.revoke));if(l){l.status="revoked";state.activations.filter(a=>a.key===l.key).forEach(a=>a.active=false);render();showDetail(l.id);}}const copy=e.target.closest("[data-copy]");if(copy){const text=copy.dataset.copy;if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>copy.textContent="Copied").catch(()=>copy.textContent="Select key above");}else copy.textContent="Select key above";}if(e.target.closest("[data-close-detail]")){$("ls-detail").hidden=true;state.selected=null;}});
 $("ls-check").addEventListener("click",()=>{const value=$("ls-key-input").value.trim().toUpperCase();const l=state.licenses.find(x=>x.key===value);const box=$("ls-check-result");box.className="ls-check-result";if(!l){box.classList.add("bad");box.innerHTML='<span class="ls-check-dot"></span> No matching sample licence found. Check the key and try again.';}else if(l.status!=="active"){box.classList.add("bad");box.innerHTML='<span class="ls-check-dot"></span> Licence found, but access is '+l.status+'.';}else{box.classList.add("good");box.innerHTML='<span class="ls-check-dot"></span> Licence valid · '+escapeHtml(l.product)+' · '+(l.days===9999?"Perpetual": "Expires "+l.expires)+'.';}});
 render();
});
