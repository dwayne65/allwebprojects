const portraits = [
  {src:"assets/12.jpeg",alt:"First portrait of Niyonshuti Dick Jameson",caption:"A glimpse of the person behind the projects."},
  {src:"assets/a.jpeg",alt:"Second portrait of Niyonshuti Dick Jameson",caption:"A different side of me, one click away."},
  {src:"assets/aq.jpeg",alt:"Third portrait of Niyonshuti Dick Jameson",caption:"Always learning, creating and moving forward."}
];
let activePortrait=0;
const image=document.querySelector("#portrait-image");
const count=document.querySelector("#photo-count");
const caption=document.querySelector("#photo-caption");
function showPortrait(index){
  activePortrait=(index+portraits.length)%portraits.length;
  const p=portraits[activePortrait];
  image.style.display="block";
  image.src=p.src;
  image.alt=p.alt;
  image.onerror=()=>{image.style.display="none";};
  count.innerHTML=`${String(activePortrait+1).padStart(2,"0")} <span>/ ${String(portraits.length).padStart(2,"0")}</span>`;
  caption.textContent=p.caption;
}
document.querySelector("#next-photo").addEventListener("click",()=>showPortrait(activePortrait+1));
document.querySelector("#previous-photo").addEventListener("click",()=>showPortrait(activePortrait-1));
document.querySelector("#photo-frame").addEventListener("click",()=>showPortrait(activePortrait+1));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const toggle=document.querySelector(".menu-toggle"),links=document.querySelector(".nav-links");
toggle.addEventListener("click",()=>{const open=links.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
