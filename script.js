const WHATSAPP = ""; // e.g. "919876543210": country code + number, digits only
const $ = s => document.querySelector(s);
const menu = $("#menu"), nav = $("#nav");
const toggle = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.tagName === "A") toggle(false); };
document.querySelector(".year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-s]").forEach(a => a.onclick = () => { $("#service").value = a.dataset.s; });
const wa = $("#wa");
if (wa) {
  if (WHATSAPP) { wa.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hello THESRCS, I would like to discuss a requirement."); wa.target = "_blank"; wa.rel = "noopener"; }
  else wa.onclick = e => { e.preventDefault(); $("#wanote").textContent = "WhatsApp is not set up yet. Please use the enquiry form."; };
}
const form = $("#form");
if (form) form.onsubmit = async e => {
  e.preventDefault();
  const out = $("#status"), button = form.querySelector("button");
  if (form.access_key.value === "YOUR_ACCESS_KEY") { out.textContent = "Not sent: the online form is not set up yet."; return; }
  button.disabled = true; out.textContent = "Sending…";
  try {
    const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
    const data = await res.json();
    if (!data.success) throw new Error();
    form.reset(); out.textContent = "Enquiry sent. Thank you.";
  } catch { out.textContent = "Your enquiry was not sent. Please try again, or contact us by phone or email."; }
  button.disabled = false;
};
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }));
  document.querySelectorAll("section:not(.hero) h2").forEach(el => { el.classList.add("fade"); io.observe(el); });
}
