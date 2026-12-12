/* ===== YOUR DETAILS ===== */
const ME={
  name:"Adarsh Gupta", initial:"A",
  roles:["Web Developer","Software Developer","B.Voc Student"],
  tagline:"I build clean, fast and responsive websites.",
  intro:"I am a B.Voc Software Development student who enjoys turning ideas into working websites using HTML, CSS and JavaScript.",
  bio:"Hello! I am Adarsh Gupta, a B.Voc Software Development student at Indira Gandhi National Tribal University (IGNTU), Amarkantak. I enjoy web development, solving problems and designing simple interfaces. I am looking for an internship where I can learn and contribute.",
  edu:"B.Voc in Software Development, IGNTU Amarkantak",
  email:"adarshgupta2305@gmail.com", phone:"+91 9340334010 ", city:"Amarkantak, Madhya Pradesh"
};
const SKILLS=[["HTML5",90],["CSS3",85],["JavaScript",75],["Responsive Design",85],["Git and GitHub",65],["Python",60]];
const PROJECTS=[
  {t:"Restaurant Website",c:"Web",d:"Menu, cart and order flow using localStorage.",s:["HTML","CSS","JS"],g:"#3b5bdb,#74c0fc"},
  {t:"To-Do List App",c:"Web",d:"Add, complete and delete tasks that persist after refresh.",s:["JS","localStorage"],g:"#f76707,#ffd43b"},
  {t:"Weather Dashboard",c:"API",d:"Shows live weather for any city using a public API.",s:["JS","API"],g:"#0ca678,#99e9f2"},
  {t:"Calculator",c:"Web",d:"Scientific calculator with keyboard support.",s:["HTML","JS"],g:"#7048e8,#e599f7"},
  {t:"Student Registration Form",c:"Forms",d:"Form with full validation and error messages.",s:["HTML","JS"],g:"#d6336c,#faa2c1"},
  {t:"Quiz Game",c:"Games",d:"Timed multiple-choice quiz that tracks the high score.",s:["JS","sessionStorage"],g:"#1c7ed6,#63e6be"}
];

/* ===== HELPERS ===== */
const $=id=>document.getElementById(id);

/* ===== FILL PAGE CONTENT FROM ME OBJECT ===== */
$("lName").textContent=ME.name; $("logo").textContent=ME.name;
$("hHead").textContent="Hi, I am "+ME.name+". "+ME.tagline;
$("hText").textContent=ME.intro; $("initial").textContent=ME.initial;
$("bio").textContent=ME.bio; $("edu").textContent=ME.edu;
$("cInfo").innerHTML="Email: "+ME.email+"<br>Phone: "+ME.phone+"<br>Location: "+ME.city;
$("foot").textContent="\u00A9 2026 "+ME.name+". Built with HTML, CSS and JavaScript.";

/* ===== LANDING: greeting + typing effect + sessionStorage ===== */
const h=new Date().getHours();
$("greet").textContent=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
let ri=0,ci=0,del=false;
function type(){
  const w=ME.roles[ri];
  $("typed").textContent=w.slice(0,ci);
  if(!del&&ci<w.length)ci++;
  else if(!del){del=true;return setTimeout(type,1100)}
  else if(del&&ci>0)ci--;
  else{del=false;ri=(ri+1)%ME.roles.length}
  setTimeout(type,del?45:90)
}
type();
function openSite(){
  $("landing").style.display="none";$("site").style.display="block";
  sessionStorage.setItem("entered","yes");   // sessionStorage: skip landing on refresh
  route();
}
$("enter").onclick=openSite;
if(sessionStorage.getItem("entered"))openSite();

/* ===== ROUTER (hash based) ===== */
function route(){
  const id=(location.hash||"#home").slice(1);
  let found=false;
  document.querySelectorAll("section.page").forEach(p=>{const on=p.id===id;p.classList.toggle("show",on);if(on)found=true});
  if(!found)$("home").classList.add("show");
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id));
  $("nav").classList.remove("open");
  if(id==="skills")animateSkills();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("menuBtn").onclick=()=>$("nav").classList.toggle("open");

/* ===== THEME TOGGLE using localStorage ===== */
function setTheme(t){
  document.documentElement.setAttribute("data-theme",t);
  $("theme").textContent=t==="dark"?"Light":"Dark";
  try{localStorage.setItem("theme",t)}catch(e){}   // remembered after browser closes
}
let saved="light";try{saved=localStorage.getItem("theme")||"light"}catch(e){}
setTheme(saved);
$("theme").onclick=()=>setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");

/* ===== SKILLS: animated progress bars ===== */
$("skillBox").innerHTML=SKILLS.map(s=>`<div class="skill"><div class="top"><span>${s[0]}</span><span>${s[1]}%</span></div>
  <div class="track"><div class="fill" data-w="${s[1]}"></div></div></div>`).join("");
function animateSkills(){
  document.querySelectorAll(".fill").forEach(f=>{f.style.width="0";setTimeout(()=>f.style.width=f.dataset.w+"%",60)});
}

/* ===== PROJECTS: category filter ===== */
let cat="All";
function renderProjects(){
  const cats=["All",...new Set(PROJECTS.map(p=>p.c))];
  $("filters").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("");
  $("filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;renderProjects()});
  $("projGrid").innerHTML=PROJECTS.filter(p=>cat==="All"||p.c===cat).map(p=>`
    <div class="card proj"><div class="thumb" style="background:linear-gradient(135deg,${p.g})"></div>
    <h3>${p.t}</h3><p>${p.d}</p><div class="chips">${p.s.map(x=>`<span class="chip">${x}</span>`).join("")}</div></div>`).join("");
}
renderProjects();

/* ===== CONTACT FORM: validation + localStorage ===== */
const mailOk=v=>/^\S+@\S+\.\S+$/.test(v);
$("cForm").onsubmit=e=>{
  e.preventDefault();
  const n=$("cn").value.trim(),m=$("ce").value.trim(),t=$("cm").value.trim();
  $("e1").textContent=n.length<2?"Enter your name (at least 2 letters).":"";
  $("e2").textContent=mailOk(m)?"":"Enter a valid email like name@example.com.";
  $("e3").textContent=t.length<10?"Write at least 10 characters.":"";
  if(n.length<2||!mailOk(m)||t.length<10)return;
  let list=[];try{list=JSON.parse(localStorage.getItem("messages"))||[]}catch(x){}
  list.push({name:n,email:m,message:t,time:new Date().toISOString()});
  try{localStorage.setItem("messages",JSON.stringify(list))}catch(x){}
  e.target.reset();$("cok").style.display="block";
};