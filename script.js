const BOOKING_URL="https://app.mmyt.co/Xm2V/7932lgdt";
const DEFAULTS={deluxeRate:2000,luxuryRate:3000,phone:"07070994574",about:"BP Place Hotel is located in Karmalichak, Patna. Enjoy a convenient location, comfortable room options and warm hospitality for your visit to the city.",address:"Property No. 1456403, Main Road, Bypass NH 30, Karmalichak, Patna, Bihar 800009. Near SBI Bank, Karmalichak.",checkIn:"12:00 PM",checkOut:"12:00 PM"};
const PHOTO_KEY="bpPlaceHotelPhotosPreview";
const PHOTO_CATALOG={
 "Room":[[0,"Room view 01"],[1,"Room view 02"],[2,"Room view 03"],[3,"Room with seating"],[4,"Room view 05"],[5,"Room view 06"],[7,"Room view 08"],[12,"Room with lounge seating"]],
 "Facade":[[11,"BP Palace exterior"]],
 "Washroom":[],
 "Reception":[[6,"Entrance and reception"]],
 "Common Area":[[8,"Guest lounge 01"],[9,"Guest lounge 02"]],
 "Banquet":[[13,"Banquet hall"]],
 "Others":[[10,"Restaurant interior"]]
};
function getHotelSettings(){try{return{...DEFAULTS,...JSON.parse(localStorage.getItem("bpPlaceHotelPreview")||"{}")}}catch{return{...DEFAULTS}}}
function getPhotos(){try{return JSON.parse(localStorage.getItem(PHOTO_KEY)||"[]")}catch{return[]}}
function applyHotelSettings(){
 const s=getHotelSettings(),set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
 set("deluxe-rate",Number(s.deluxeRate).toLocaleString("en-IN"));set("luxury-rate",Number(s.luxuryRate).toLocaleString("en-IN"));
 set("about-text",s.about);set("hotel-address",s.address);
 document.querySelectorAll("[data-hotel-phone]").forEach(el=>{el.textContent=s.phone;if(el.tagName==="A")el.href="tel:"+s.phone.replace(/[^0-9+]/g,"")});
}
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}))}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
function renderGallery(category="Room"){
 const grid=document.getElementById("gallery-grid");if(!grid)return;grid.innerHTML="";
 const originals=PHOTO_CATALOG[category]||[];
 const local=getPhotos().filter(p=>p.category===category);
 if(!originals.length&&!local.length){grid.innerHTML='<div class="empty-gallery"><span>✧</span><strong>No '+category+' Photos Yet</strong><p>Add '+category.toLowerCase()+' photographs from the Admin Panel when available.</p><a href="admin/#photos">Open Photo Manager →</a></div>';return}
 originals.forEach(([index,label])=>{
  const card=document.createElement("figure");card.className="gallery-photo-card";
  const photo=document.createElement("div");photo.className="photo-sprite";photo.setAttribute("role","img");photo.setAttribute("aria-label",label);
  const col=index%4,row=Math.floor(index/4);photo.style.backgroundPosition=(col/3*100)+"% "+(row/3*100)+"%";
  const caption=document.createElement("figcaption");caption.textContent=label;card.append(photo,caption);grid.append(card);
 });
 local.forEach(p=>{
  const card=document.createElement("figure");card.className="gallery-photo-card";
  const img=document.createElement("img");img.src=p.data;img.alt=p.name||category+" photo";
  const caption=document.createElement("figcaption");caption.textContent=p.name||category;card.append(img,caption);grid.append(card);
 });
}
document.querySelectorAll(".gallery-tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".gallery-tab").forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active))});renderGallery(btn.dataset.category)}));
applyHotelSettings();renderGallery();
