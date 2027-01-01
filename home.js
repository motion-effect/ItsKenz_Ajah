import {getData} from "./public-data.js";

const data=await getData();
const profile=data.profile||{};
const name=profile.name||"ItsKenz_Ajah";
document.querySelector("#creator-name").textContent=name;
document.querySelector("#bio").textContent=profile.bio||"Welcome to my web";
if(profile.avatar)document.querySelector("#avatar").src=profile.avatar;
if(profile.banner)document.querySelector("#banner-image").src=profile.banner;
document.querySelector("#footer-year").textContent=new Date().getFullYear();

const openButton=document.querySelector("#open-donate");
const closeButton=document.querySelector("#close-donate");
const sheet=document.querySelector("#donate-sheet");
const backdrop=document.querySelector("#donate-backdrop");
let previousFocus=null;
function openDonate(){
  previousFocus=document.activeElement;
  backdrop.hidden=false;
  requestAnimationFrame(()=>{
    backdrop.classList.add("is-visible");
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden","false");
    closeButton.focus();
  });
  document.body.classList.add("sheet-active");
}
function closeDonate(){
  sheet.classList.remove("is-open");
  sheet.setAttribute("aria-hidden","true");
  backdrop.classList.remove("is-visible");
  document.body.classList.remove("sheet-active");
  window.setTimeout(()=>{backdrop.hidden=true;previousFocus?.focus();},280);
}
openButton.addEventListener("click",openDonate);
closeButton.addEventListener("click",closeDonate);
backdrop.addEventListener("click",closeDonate);
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&sheet.classList.contains("is-open"))closeDonate();
});
sheet.querySelectorAll(".donate-option").forEach(option=>{
  option.addEventListener("click",()=>closeDonate());
});