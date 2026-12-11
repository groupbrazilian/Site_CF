(() => {
  'use strict';
  const toggle=document.querySelector('[data-menu-toggle]'),nav=document.querySelector('[data-nav]');
  const language=document.documentElement.lang.split('-')[0];
  const labels=({pt:{submenu:'Mostrar serviços',pause:'Reduzir movimento',resume:'Ativar movimento'},en:{submenu:'Show services',pause:'Reduce motion',resume:'Enable motion'},es:{submenu:'Mostrar servicios',pause:'Reducir movimiento',resume:'Activar movimiento'}})[language]||{submenu:'Mostrar serviços',pause:'Reduzir movimento',resume:'Ativar movimento'};
  const mobile=matchMedia('(max-width:1180px)');
  function closeNav(){nav?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');document.querySelectorAll('.dropdown').forEach(d=>setDropdown(d,false))}
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';closeNav();nav.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open))});document.addEventListener('click',e=>{if(!e.target.closest('.nav-wrap'))closeNav()});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeNav()});mobile.addEventListener('change',closeNav)}
  function setDropdown(d,open){d.classList.toggle('is-open',open);d.querySelector('.submenu-toggle')?.setAttribute('aria-expanded',String(open))}
  document.querySelectorAll('.dropdown').forEach((d,i)=>{const panel=d.querySelector('.dropdown-menu');if(!panel)return;panel.id='submenu-services-'+i;const b=document.createElement('button');b.type='button';b.className='submenu-toggle';b.setAttribute('aria-label',labels.submenu);b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',panel.id);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';panel.before(b);b.addEventListener('click',()=>setDropdown(d,!d.classList.contains('is-open')));d.addEventListener('pointerenter',()=>{if(!mobile.matches)setDropdown(d,true)});d.addEventListener('pointerleave',()=>{if(!mobile.matches&&!d.contains(document.activeElement))setDropdown(d,false)});d.addEventListener('focusin',()=>{if(!mobile.matches)setDropdown(d,true)});d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget))setDropdown(d,false)})});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=document.activeElement?.closest('.dropdown');if(d&&d.classList.contains('is-open')){setDropdown(d,false);d.querySelector('.submenu-toggle')?.focus();return}if(nav?.classList.contains('is-open')){closeNav();toggle?.focus()}});
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  if('IntersectionObserver'in window){const seen=new WeakSet(),io=new IntersectionObserver(entries=>{for(const entry of entries){entry.target.classList.toggle('is-visible',entry.isIntersecting);if(entry.isIntersecting&&!seen.has(entry.target)){seen.add(entry.target);entry.target.querySelector('.section-head,.hero-copy,.page-hero-content')?.classList.add('enter')}}},{threshold:.02});document.querySelectorAll('main>.hero,main>.page-hero,main>.section').forEach(s=>io.observe(s))}
  const footer=document.querySelector('.footer-bottom');if(footer){const b=document.createElement('button');b.type='button';b.className='motion-toggle';b.setAttribute('aria-pressed',String(reduced.matches));b.textContent=reduced.matches?labels.resume:labels.pause;if(reduced.matches)document.body.classList.add('motion-paused');b.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');b.setAttribute('aria-pressed',String(paused));b.textContent=paused?labels.resume:labels.pause});footer.append(b)}
  document.addEventListener('visibilitychange',()=>document.body.classList.toggle('tab-hidden',document.hidden));

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('img[src*="assets/img/"]').forEach(image => {
    const source = image.getAttribute('src');
    if (!source) return;

    const extension = source.match(/\.[^.]+$/)?.[0].toLowerCase();
    if (!extension) return;

    const alternatives = ['.webp', '.jpg', '.jpeg', '.png']
      .filter(candidate => candidate !== extension)
      .map(candidate => source.slice(0, -extension.length) + candidate);
    let nextAlternative = 0;
    const tryNextAlternative = () => {
      if (nextAlternative < alternatives.length) {
        image.src = alternatives[nextAlternative++];
      }
    };

    image.addEventListener('error', tryNextAlternative);
    if (image.complete && image.naturalWidth === 0) tryNextAlternative();
  });

  const budgetForm = document.querySelector('[data-whatsapp-form]');
  if (budgetForm) {
    const language = document.documentElement.lang.split('-')[0];
    const copy = ({
      en: {intro:'Hello, I found CF Industrial through your website and would like to request a quote.',name:'Name',company:'Company',service:'Service',material:'Material',dimensions:'Dimensions',quantity:'Quantity',deadline:'Required deadline',details:'Details',missing:'Not provided',define:'To be defined',arrange:'To be agreed',none:'No additional details',attachment:'If needed, I will send a drawing, file or photo in the conversation.'},
      es: {intro:'Hola, encontré CF Industrial en su sitio web y quisiera solicitar un presupuesto.',name:'Nombre',company:'Empresa',service:'Servicio',material:'Material',dimensions:'Medidas',quantity:'Cantidad',deadline:'Plazo deseado',details:'Detalles',missing:'No informado',define:'Por definir',arrange:'A convenir',none:'Sin detalles adicionales',attachment:'Si es necesario, enviaré un plano, archivo o foto en la conversación.'},
      pt: {intro:'Olá, encontrei a CF Industrial pelo site e gostaria de solicitar um orçamento.',name:'Nome',company:'Empresa',service:'Serviço',material:'Material',dimensions:'Medidas',quantity:'Quantidade',deadline:'Prazo desejado',details:'Detalhes',missing:'Não informado',define:'A definir',arrange:'A combinar',none:'Sem detalhes adicionais',attachment:'Se necessário, enviarei desenho, arquivo ou foto na sequência.'}
    })[language] || {};
    budgetForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(budgetForm);
      const value = key => String(data.get(key) || '').trim();
      const lines = [
        copy.intro,
        '',
        `${copy.name}: ${value('nome')}`,
        `${copy.company}: ${value('empresa') || copy.missing}`,
        `${copy.service}: ${value('servico')}`,
        `${copy.material}: ${value('material') || copy.define}`,
        `${copy.dimensions}: ${value('medidas') || copy.define}`,
        `${copy.quantity}: ${value('quantidade') || copy.define}`,
        `${copy.deadline}: ${value('prazo') || copy.arrange}`,
        `${copy.details}: ${value('detalhes') || copy.none}`,
        '',
        copy.attachment
      ];
      const url = `https://wa.me/5541987517276?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
