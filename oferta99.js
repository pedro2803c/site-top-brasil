(function(){
  // Eventos do Meta Pixel na /oferta99. O pixel e o PageView ja vem do app.js.
  var LEAD_KEY = 'sp99_lead_fired';

  function posicao(a){
    if (a.dataset && a.dataset.pos) return a.dataset.pos;
    if (a.closest('header')) return 'menu';
    var s = a.closest('section');
    if (s && s.id === 'topo') return 'abertura';
    if (s && s.id) return s.id;
    if (a.closest('footer')) return 'rodape';
    return s ? 'secao' : 'flutuante';
  }

  function send(){
    if (typeof window.fbq === 'function') { window.fbq.apply(null, arguments); return true; }
    return false;
  }

  document.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('a[href^="https://wa.me/"]');
    if (!a) return;
    try {
      if (!sessionStorage.getItem(LEAD_KEY)) {
        var eid = 'lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        if (send('track', 'Lead', {value: 99, currency: 'BRL'}, {eventID: eid})) sessionStorage.setItem(LEAD_KEY, '1');
      }
    } catch (e) {}
    try { send('trackCustom', 'CliqueWhatsApp', {posicao: posicao(a)}); } catch (e) {}
  }, true);
})();
