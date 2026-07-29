// Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

  function closeMobileNav(){
    menuToggle.classList.remove('open');
    mobileNav.classList.remove('open');
    mobileNavBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  }
  function openMobileNav(){
    menuToggle.classList.add('open');
    mobileNav.classList.add('open');
    mobileNavBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
  }
  if(menuToggle){
    menuToggle.addEventListener('click', () => {
      mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
    });
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));
    window.addEventListener('resize', () => {
      if(window.innerWidth > 760) closeMobileNav();
    });
  }

  // Nav background on scroll
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 40){ nav.classList.add('scrolled'); } else { nav.classList.remove('scrolled'); }
  });

  // Depth ruler logic
  const depthNum = document.getElementById('depth-num');
  const depthLabel = document.getElementById('depth-label');
  const depthNumM = document.getElementById('depth-num-m');
  const depthLabelM = document.getElementById('depth-label-m');
  const maxDepth = 42;

  const layerZones = [
    {id:'inicio', label:'SUPERFICIE'},
    {id:'concepto', label:'SUPERFICIE'},
    {id:'carta', label:'ESTRATOS'},
    {id:'ambiente', label:'TERRENO'},
    {id:'opiniones', label:'ESTRATO SOCIAL'},
    {id:'reserva', label:'FONDO'}
  ];

  function updateDepth(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
    const depth = Math.round(pct * maxDepth);
    depthNum.textContent = '−' + depth + ' m';
    depthNumM.textContent = '−' + depth + ' m';

    let currentLabel = 'SUPERFICIE';
    for(const zone of layerZones){
      const el = document.getElementById(zone.id);
      if(el){
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight * 0.5){
          currentLabel = zone.label;
        }
      }
    }
    depthLabel.textContent = currentLabel;
    depthLabelM.textContent = currentLabel;
  }
  window.addEventListener('scroll', updateDepth, {passive:true});
  updateDepth();

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.14});
  revealEls.forEach(el => io.observe(el));