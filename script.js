const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add("show"); });
},{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const navLinks=[...document.querySelectorAll(".navbar nav a")];
const sections=["home","map-section","intelligence","response"].map(id=>document.getElementById(id));
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>s&&navObserver.observe(s));

const modeButtons=document.querySelectorAll(".map-btn");
const zones=document.querySelectorAll(".risk-zone");
modeButtons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    modeButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const mode=btn.dataset.mode;
    zones.forEach(z=>{
      z.style.opacity = mode==="risk" ? "1" : mode==="rain" ? ".35" : ".65";
    });
    toast(mode==="risk"?"Risk probability layer active":mode==="rain"?"Rainfall intensity layer active":"Terrain susceptibility layer active");
  });
});

const simulateBtn=document.getElementById("simulateBtn");
let simulated=false;
simulateBtn.addEventListener("click",()=>{
  simulated=!simulated;
  const score=simulated?91:68;
  document.getElementById("heroScore").textContent=score;
  document.getElementById("regionalScore").textContent=score;
  document.getElementById("riskTrack").style.width=score+"%";
  document.getElementById("heroStatus").textContent=simulated?"CRITICAL":"ELEVATED";
  document.getElementById("heroStatus").style.color=simulated?"var(--red)":"var(--orange)";
  document.getElementById("regionalMessage").textContent=simulated
    ?"Simulation: extreme rainfall and saturation have pushed the network into critical response mode."
    :"Rainfall intensity is pushing multiple slopes toward a higher-risk state.";
  document.getElementById("selectedRisk").textContent=simulated?"94% landslide probability":"87% landslide probability";
  document.getElementById("selectedZone").textContent=simulated?"Kullu Valley • CRITICAL":"Kullu Valley";
  toast(simulated?"⚠ Simulated critical event activated":"✓ Regional conditions returned to baseline");
});

document.getElementById("reportBtn").addEventListener("click",()=>{
  toast("Field report workflow ready • GPS + photo/video + offline sync");
});

function toast(message){
  const t=document.getElementById("toast");
  t.textContent=message;t.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>t.classList.remove("show"),2600);
}

// Google Maps risk-marker interaction.
const riskMarkers = document.querySelectorAll(".risk-marker");
const selectedZone = document.getElementById("selectedZone");
const selectedRisk = document.getElementById("selectedRisk");
riskMarkers.forEach(marker => {
  marker.addEventListener("click", () => {
    selectedZone.textContent = marker.dataset.zone;
    selectedRisk.textContent = marker.dataset.risk + " landslide probability";
    toast(marker.dataset.zone + " selected • " + marker.dataset.risk + " risk");
  });
});

document.getElementById("focusRisk").addEventListener("click", () => {
  const frame = document.getElementById("googleMap");
  // Google Maps Embed API view is centered on Himachal Pradesh for this prototype.
  frame.src = "https://www.google.com/maps/embed/v1/view?center=31.1048,77.1734&zoom=9&maptype=roadmap&key=YOUR_GOOGLE_MAPS_API_KEY";
  toast("Map focused on the Himachal Pradesh reference region");
});

// Show a helpful message if the placeholder key is still present.
const googleMap = document.getElementById("googleMap");
const mapApiNote = document.getElementById("mapApiNote");
if (googleMap.src.includes("YOUR_GOOGLE_MAPS_API_KEY")) {
  mapApiNote.style.display = "block";
}
