const $ = s => [...document.querySelectorAll(s)];
const menu = document.getElementById('menu'), nav = document.getElementById('nav'), langBtn = document.getElementById('lang');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

// Arabic lives in the HTML, English in data-en
$('[data-en]').forEach(e => e.dataset.ar = e.textContent);
function setLang(l) {
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $('[data-en]').forEach(e => e.textContent = e.dataset[l]);
  langBtn.textContent = l === 'ar' ? 'EN' : 'ع';
  try { localStorage.setItem('lang', l); } catch {}
}
langBtn.onclick = () => setLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
let saved; try { saved = localStorage.getItem('lang'); } catch {}
if ((new URLSearchParams(location.search).get('lang') || saved) === 'en') setLang('en');

const service = document.getElementById('service');
$('[data-s]').forEach(a => a.onclick = () => service.selectedIndex = a.dataset.s);
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  location.href = 'mailto:Muradabdalmumn45@gmail.com?subject=' + encodeURIComponent(service.value) + '&body=' + encodeURIComponent(document.getElementById('msg').value);
};
document.getElementById('year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add('in'), io.unobserve(x.target))), { rootMargin: '0px 0px -40px' });
  $('.reveal').forEach(e => io.observe(e));
}

// Small real 3D wireframe (rotating torus), no library
const c = document.getElementById('shape'), g = c.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible = true;
function draw(t) {
  const w = c.width = c.clientWidth, h = c.height = c.clientHeight, a = t / 7000, S = Math.min(w, h) * .3;
  g.strokeStyle = '#A51F35';
  for (let i = 0; i < 28; i++) {
    g.beginPath();
    for (let j = 0; j <= 20; j++) {
      const u = i / 28 * 6.283, v = j / 20 * 6.283, r = 1 + .4 * Math.cos(v);
      let x = r * Math.cos(u), y = r * Math.sin(u), z = .4 * Math.sin(v);
      [y, z] = [y * Math.cos(1) - z * Math.sin(1), y * Math.sin(1) + z * Math.cos(1)];
      [x, z] = [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];
      const k = S * 4 / (4 + z);
      g.lineTo(w * (document.documentElement.dir === 'rtl' ? .25 : .75) + x * k, h / 2 + y * k);
    }
    g.stroke();
  }
}
function loop(t) { if (visible) draw(t); requestAnimationFrame(loop); }
new IntersectionObserver(es => visible = es[0].isIntersecting).observe(c);
if (still) draw(0); else requestAnimationFrame(loop);
