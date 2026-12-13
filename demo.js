(function(){
  var M = [{"id": "vellura", "url": "https://vellura-landing.vercel.app/", "name": "Vellura · Psicologia e Bem-estar", "seg": "Saúde e psicologia"}, {"id": "advocacia", "url": "https://lp-advogado-ivory.vercel.app/", "name": "Martins & Rocha · Advocacia", "seg": "Advocacia"}, {"id": "steepl", "url": "https://steepl-engenharia-lp.vercel.app/", "name": "Steepl Engenharia", "seg": "Engenharia industrial"}, {"id": "sushi", "url": "https://sushi-today-landing.vercel.app/", "name": "Sushi Today", "seg": "Restaurante japonês"}, {"id": "sonder", "url": "https://sonder-house-five.vercel.app/", "name": "Sonder House", "seg": "Imobiliário"}, {"id": "contabilidade", "url": "https://lp-contabilidade-mais.vercel.app/", "name": "Contabilidade Mais", "seg": "Contabilidade"}, {"id": "saborearte", "url": "https://sabor-e-arte-lp.vercel.app/", "name": "Sabor & Arte", "seg": "Restaurante"}, {"id": "dentora", "url": "https://dentora-landing-page-nu.vercel.app/", "name": "Dentora", "seg": "Odontologia"}, {"id": "nutrisavvy", "url": "https://lp-nutricionista-one.vercel.app/", "name": "NutriSavvy", "seg": "Nutrição"}, {"id": "crust", "url": "https://crust-pizza-lp.vercel.app/", "name": "Crust Pizza Co.", "seg": "Pizzaria"}, {"id": "pedroux", "url": "https://pedroux.vercel.app/", "name": "Pedro Henrique · Design Digital", "seg": "Portfólio criativo"}, {"id": "donagracinha", "url": "https://agencia-dona-gracinha.vercel.app/", "name": "Agência Dona Gracinha", "seg": "Serviços domésticos"}, {"id": "eletricadmaisd", "url": "https://eletrica-dmaisd-v1.vercel.app/", "name": "Elétrica D+D", "seg": "Serviços elétricos"}, {"id": "agil", "url": "https://agil-desentupidora-24h.vercel.app/", "name": "Ágil Desentupidora 24h", "seg": "Desentupidora"}, {"id": "simposio", "url": "https://simposio-macae.vercel.app/", "name": "Simpósio Macaé", "seg": "Eventos"}, {"id": "toledovaz", "url": "https://toledovazadvocacia.com.br/", "name": "Toledo Vaz Advocacia", "seg": "Advocacia"}, {"id": "hidroflora", "url": "https://lp.hidrofloradesentupidora.com.br/", "name": "Hidroflora Desentupidora", "seg": "Desentupidora"}, {"id": "sitepro", "url": "https://www.siteprobrasil.com.br/", "name": "SitePro Brasil", "seg": "Agência de sites"}, {"id": "alimentosmaia", "url": "https://alimentosmaia.com.br/", "name": "Alimentos Maia", "seg": "Indústria alimentícia"}, {"id": "escorpiao", "url": "https://escorpiao.valddtdst.com.br/", "name": "Val Pereira · Dedetização", "seg": "Controle de pragas"}, {"id": "chaveiromarajo", "url": "https://chaveiro-marajo-v3.vercel.app/", "name": "Chaveiro Marajó", "seg": "Chaveiro"}, {"id": "palomaburgo", "url": "https://paloma-burgo-advocacia.vercel.app/", "name": "Burgos Advocacia", "seg": "Direito de família"}, {"id": "serena", "url": "https://mega-hair-serena-site.vercel.app/", "name": "Serena · Mega Hair", "seg": "Beleza"}, {"id": "certifiza", "url": "https://certifiza-zeta.vercel.app/", "name": "Certifiza", "seg": "Certificação digital"}, {"id": "sevengreen", "url": "https://site-seven-green-21.vercel.app/", "name": "Arte que Acalma · Érica Huhn", "seg": "Curso online"}, {"id": "nathalia", "url": "https://nathalia-leite-megahair.vercel.app/", "name": "Nathalia Leite · Mega Hair", "seg": "Beleza"}];
  var WA = '5549998339734';
  var q = new URLSearchParams(location.search), i = 0;
  M.forEach(function(m, k){ if (m.id === q.get('m')) i = k; });
  var embed = q.get('embed') === '1' && window.parent !== window;
  if (embed) {
    document.documentElement.classList.add('embed');
    var tell = function(msg){ try { parent.postMessage(msg, location.origin); } catch (e) {} };
    document.getElementById('cls').onclick = function(){ tell('demo:close'); };
    document.getElementById('cta').addEventListener('click', function(e){ e.preventDefault(); tell('demo:offer'); });
    document.querySelector('.lg').addEventListener('click', function(e){ e.preventDefault(); tell('demo:close'); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') tell('demo:close'); });
  }
  var fr = document.getElementById('fr'), ld = document.getElementById('ld'), dev = document.getElementById('dev'), tip = document.getElementById('tip'), th = document.getElementById('th');
  if (window.matchMedia && matchMedia('(max-width: 680px)').matches) dev.className = 'dev mob';
  M.forEach(function(m, k){ var a = document.createElement('a'); a.href = '?m=' + m.id; a.textContent = m.name.split(' · ')[0]; a.addEventListener('click', function(e){ e.preventDefault(); go(k); }); th.appendChild(a); });
  var tipT = 0, loadT = 0, first = true;
  function go(k){
    i = (k + M.length) % M.length; var m = M[i];
    document.title = m.name + ' · Demonstração | SitePro Brasil';
    document.getElementById('nm').textContent = m.name;
    document.getElementById('sg').textContent = 'Ao vivo · ' + m.seg;
    document.getElementById('url').textContent = m.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    document.getElementById('ldn').textContent = m.name;
    document.getElementById('cnt').textContent = (i + 1) + ' / ' + M.length;
    document.getElementById('ext').href = m.url;
    [].forEach.call(th.children, function(a, k2){ a.classList.toggle('on', k2 === i); });
    var on = th.children[i]; if (on) th.scrollTo({ left: on.offsetLeft - th.clientWidth / 2 + on.clientWidth / 2, behavior: first ? 'auto' : 'smooth' });
    ld.classList.remove('hide');
    fr.src = m.url;
    clearTimeout(loadT); loadT = setTimeout(done, 7000);
    try { history.replaceState(null, '', '?m=' + m.id + (embed ? '&embed=1' : '')); } catch (e) {}
    first = false;
  }
  function done(){ clearTimeout(loadT); ld.classList.add('hide'); tip.classList.add('show'); clearTimeout(tipT); tipT = setTimeout(function(){ tip.classList.remove('show'); }, 3800); }
  fr.addEventListener('load', function(){ if (fr.getAttribute('src')) setTimeout(done, 250); });
  document.getElementById('prev').onclick = function(){ go(i - 1); };
  document.getElementById('next').onclick = function(){ go(i + 1); };
  document.addEventListener('keydown', function(e){ if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); });
  [].forEach.call(document.querySelectorAll('.seg button'), function(b){
    b.onclick = function(){ [].forEach.call(document.querySelectorAll('.seg button'), function(x){ x.classList.toggle('on', x === b); }); dev.className = 'dev ' + b.dataset.d; };
  });
  go(i);
})();
