import {esc,getData} from "./public-data.js";
const d=await getData();const p=d.profile||{};
const name=p.name||"ItsKenz_Ajah";
document.querySelector("#creator-name").textContent=name;
document.querySelector("#bio").textContent=p.bio||"Kreator digital • Minecraft creations • Eksperimen visual";
if(p.avatar)document.querySelector("#avatar").src=p.avatar;
if(p.banner){const cover=document.querySelector("#cover");cover.style.backgroundImage="linear-gradient(90deg,rgba(10,10,10,.15),rgba(10,10,10,.35)),url('"+String(p.banner).replace(/['"\\\\]/g,"")+"')";cover.classList.add("has-banner");}
const items=(d.products||[]).filter(x=>x.published).slice(0,3);
document.querySelector("#featured").innerHTML=items.length?items.map(x=>`<article class="product"><div class="product-img">${x.image?'<img src="'+esc(x.image)+'" alt="">':'<div class="placeholder-art">✦</div>'}</div><div class="product-body"><div class="product-meta"><span class="pill">${esc(x.category)}</span><span class="price">${x.type==="premium"?"PREMIUM":"GRATIS"}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="product-foot"><small>${esc(x.version||"Karya ItsKenz_Ajah")}</small><a class="btn small" href="downloads.html">Lihat karya ↗</a></div></div></article>`).join(""):'<div class="empty">Karya pilihan akan segera hadir. Cek halaman karya dan download untuk update berikutnya.</div>';