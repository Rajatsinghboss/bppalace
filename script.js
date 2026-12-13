const BOOKING_URL = "https://app.mmyt.co/Xm2V/7932lgdt";
const DEFAULTS = { deluxeRate:2000, luxuryRate:3000, phone:"07070994574", about:"BP Place Hotel is located in Karmalichak, Patna. Enjoy a convenient location, comfortable room options and warm hospitality for your visit to the city.", address:"Property No. 1456403, Main Road, Bypass NH 30, Karmalichak, Patna, Bihar 800009. Near SBI Bank, Karmalichak.", checkIn:"12:00 PM", checkOut:"12:00 PM" };
const PHOTO_KEY = "bpPlaceHotelPhotosPreview";
const CATEGORIES = ["Room","Facade","Washroom","Reception","Common Area","Banquet","Others"];
function getHotelSettings(){try{return{...DEFAULTS,...JSON.parse(localStorage.getItem("bpPlaceHotelPreview")||"{}")}}catch{return{...DEFAULTS}}}
function getPhotos(){try{return JSON.parse(localStorage.getItem(PHOTO_KEY)||"[]")}catch{return[]}}
function applyHotelSettings(){
 const s=getHotelSettings();
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
 set("deluxe-rate",Number(s.deluxeRate).toLocaleString("en-IN"));set("luxury-rate",Number(s.luxuryRate).toLocaleString("en-IN"));
 set("about-text",s.about);set("hotel-address",s.address);
 document.querySelectorAll("[data-hotel-phone]").forEach(el=>{el.textContent=s.phone;if(el.tagName==="A")el.href="tel:"+s.phone.replace(/[^0-9+]/g,"")});
}
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}))}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
function renderGallery(category="Room"){
 const grid=document.getElementById("gallery-grid");if(!grid)return;
 const photos=getPhotos().filter(p=>p.category===category);
 grid.innerHTML="";
 if(!photos.length){grid.innerHTML='<div class="empty-gallery"><span>✧</span><strong>No '+category+' Photos Added Yet</strong><p>Upload '+category.toLowerCase()+' photos from the Admin Panel to show them here.</p><a href="admin/#photos">Open Photo Manager →</a></div>';return}
 photos.forEach(p=>{const card=document.createElement("figure");card.className="gallery-photo-card";const img=document.createElement("img");img.src=p.data;img.alt=p.name||category+" photo";const cap=document.createElement("figcaption");cap.textContent=p.name||category;card.append(img,cap);grid.append(card)});
}
document.querySelectorAll(".gallery-tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".gallery-tab").forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active))});renderGallery(btn.dataset.category)}));
applyHotelSettings();renderGallery();
