/* Efeitos de rolagem do site Isaak Sales.
   Sem JavaScript ou com "reduzir movimento" ligado, tudo aparece parado e legível. */
(function () {
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduz || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion');

  // Rolagem suave (Lenis), ligada ao ScrollTrigger
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.1 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        var alvo = id.length > 1 ? document.querySelector(id) : null;
        if (!alvo) return;
        e.preventDefault();
        lenis.scrollTo(alvo, { offset: -12 });
        history.replaceState(null, '', id);
      });
    });
  }

  // 1. O sol nasce atrás do retrato
  var sol = document.querySelector('.sol');
  if (sol) {
    gsap.fromTo(sol, { yPercent: 38, scale: 0.86 }, {
      yPercent: 0, scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.15
    });
    gsap.to(sol, {
      yPercent: -10, ease: 'none',
      scrollTrigger: { trigger: '#topo', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  // 2. A curva de desempenho se desenha com a rolagem
  var traco = document.querySelector('.curva-traco');
  if (traco) {
    var L = traco.getTotalLength();
    gsap.set(traco, { strokeDasharray: L, strokeDashoffset: L });
    gsap.set('.curva-sol, .curva-nota', { autoAlpha: 0 });
    var tl = gsap.timeline({
      scrollTrigger: { trigger: traco.closest('.card'), start: 'top 78%', end: 'top 30%', scrub: 0.6 }
    });
    tl.to(traco, { strokeDashoffset: 0, ease: 'none', duration: 1 })
      .to('.curva-sol', { autoAlpha: 1, duration: 0.12 }, 0.72)
      .to('.curva-nota', { autoAlpha: 1, y: 0, duration: 0.15 }, 0.8);
  }

  // 3. O marca-texto passa atrás da palavra-chave
  document.querySelectorAll('.it').forEach(function (el) {
    if (el.closest('.dark')) return;
    gsap.fromTo(el, { backgroundSize: '0% 100%' }, {
      backgroundSize: '100% 100%', duration: 0.9, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  });

  // Entrada leve dos títulos de seção e dos cartões
  gsap.utils.toArray('section .sec, section h2').forEach(function (el) {
    gsap.from(el, {
      y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
  ScrollTrigger.batch('.card, .ph', {
    start: 'top 90%', once: true,
    onEnter: function (b) {
      gsap.from(b, { y: 28, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 });
    }
  });
})();
