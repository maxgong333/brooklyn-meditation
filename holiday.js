/* Brooklyn Meditation — holiday season touches.
   Shows a top bar + footer greeting on every page, and soft gold embers on the homepage hero.
   Turns itself off automatically on Jan 11, 2027. To remove early, delete the <script src="holiday.js"> tag. */
(function () {
  var END = new Date('2027-01-11T00:00:00');
  if (new Date() >= END) return;

  var css = `
  .hs-bar{position:fixed;top:0;left:0;right:0;z-index:998;height:38px;display:flex;align-items:center;justify-content:center;gap:14px;padding:0 44px;background:linear-gradient(90deg,#1C1C15,#2B2A20 50%,#1C1C15);color:#E9DCC0;font-family:'Jost',sans-serif;font-size:.78rem;letter-spacing:.08em;white-space:nowrap;overflow:hidden}
  .hs-bar b{font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:500;font-size:1.02rem;letter-spacing:.01em;color:#D4B57A}
  .hs-bar a{color:#F5EFE0;text-decoration:none;border-bottom:1px solid rgba(212,181,122,.55);padding-bottom:1px;transition:color .2s}
  .hs-bar a:hover{color:#D4B57A}
  .hs-bar i{width:4px;height:4px;border-radius:50%;background:#B49150;display:inline-block;flex:none}
  .hs-bar .hs-x{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:0;color:rgba(233,220,192,.6);font-size:.9rem;cursor:pointer;padding:6px}
  .hs-bar .hs-x:hover{color:#F5EFE0}
  body.hs-on{padding-top:38px}
  body.hs-on .navbar{top:38px}
  .hs-embers{position:absolute;inset:0;z-index:1;pointer-events:none}
  .hs-greet{text-align:center;padding:56px 24px 60px;background:linear-gradient(180deg,#F7F3EA,#EFE8DA)}
  .hs-greet .k{font-family:'Jost',sans-serif;font-size:.7rem;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:#8A6D38}
  .hs-greet p{font-family:'Cormorant Garamond',serif;font-size:1.9rem;line-height:1.35;color:#1F2328;margin:12px auto 0;max-width:720px}
  .hs-greet p em{color:#8A6D38}
  .hs-greet .orn{width:90px;height:1px;margin:22px auto 0;background:linear-gradient(90deg,transparent,#B49150,transparent)}
  @media (max-width:768px){
    .hs-bar{height:34px;gap:10px;font-size:.7rem;letter-spacing:.04em;padding:0 34px 0 12px}
    .hs-bar b{font-size:.92rem}
    .hs-bar .hs-long,.hs-bar .hs-long-dot{display:none}
    body.hs-on{padding-top:34px}
    body.hs-on .navbar{top:34px}
    .hs-greet{padding:44px 20px 48px}
    .hs-greet p{font-size:1.45rem}
  }`;

  function ready(fn){ if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    /* 1. Top bar (can be dismissed for the visit) */
    var hidden = false; try { hidden = sessionStorage.getItem('bm_hs_bar') === '1'; } catch (e) {}
    if (!hidden) {
      var bar = document.createElement('div');
      bar.className = 'hs-bar';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Holiday season announcements');
      bar.innerHTML =
        '<b>Holiday Season</b><i></i>' +
        '<a href="events.html#upcoming">New Year\u2019s Eve Retreat</a><i></i>' +
        '<a href="membership.html#gift-cards">Gift Cards</a><i class="hs-long-dot"></i>' +
        '<a class="hs-long" href="membership.html#holiday">2-Month Holiday Special</a>' +
        '<button class="hs-x" aria-label="Close">\u2715</button>';
      document.body.prepend(bar);
      document.body.classList.add('hs-on');
      bar.querySelector('.hs-x').addEventListener('click', function () {
        bar.remove(); document.body.classList.remove('hs-on');
        try { sessionStorage.setItem('bm_hs_bar', '1'); } catch (e) {}
      });
    }

    /* 2. Greeting above the footer */
    var foot = document.querySelector('footer');
    if (foot) {
      var gr = document.createElement('section');
      gr.className = 'hs-greet';
      gr.innerHTML = '<div class="k">From all of us at Brooklyn Meditation</div>' +
        '<p>Wishing you a peaceful close to 2026<br>and a <em>clear beginning</em> in 2027.</p><div class="orn"></div>';
      foot.parentNode.insertBefore(gr, foot);
    }

    /* 3. Soft gold embers — homepage hero only */
    var hero = document.querySelector('.hero');
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hero && !calm) {
      var cv = document.createElement('canvas'); cv.className = 'hs-embers'; cv.setAttribute('aria-hidden', 'true');
      hero.appendChild(cv);
      var ctx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, P = [];
      var N = window.innerWidth < 768 ? 22 : 44;
      function size(){ W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr,0,0,dpr,0,0); }
      size(); window.addEventListener('resize', size);
      for (var i = 0; i < N; i++) P.push({ x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.8+0.6, v: Math.random()*0.35+0.12, a: Math.random()*0.5+0.25, s: Math.random()*6.28 });
      var visible = true;
      if ('IntersectionObserver' in window) new IntersectionObserver(function(e){ visible = e[0].isIntersecting; }).observe(hero);
      (function tick(){
        if (visible) {
          ctx.clearRect(0,0,W,H);
          for (var j = 0; j < P.length; j++) {
            var p = P[j]; p.y -= p.v; p.s += 0.01;
            var x = p.x + Math.sin(p.s) * 8;
            if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
            var g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r*4);
            g.addColorStop(0, 'rgba(232,200,130,' + p.a + ')'); g.addColorStop(1, 'rgba(232,200,130,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, p.y, p.r*4, 0, 6.28); ctx.fill();
          }
        }
        requestAnimationFrame(tick);
      })();
    }
  });
})();
