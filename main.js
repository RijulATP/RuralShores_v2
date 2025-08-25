// Sticky header shadow on scroll
const header = document.getElementById('siteHeader');
const onScroll = () => {
  if (window.scrollY > 4) header.classList.add('is-scrolled');
  else header.classList.remove('is-scrolled');
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Dropdowns (click-to-open on mobile, hover works on desktop)
const dropdownParents = document.querySelectorAll('.has-dropdown');
dropdownParents.forEach((li) => {
  const btn = li.querySelector('.dropdown-toggle');
  const dd = li.querySelector('.dropdown');

  // mark expanded for CSS caret on desktop hover too
  li.addEventListener('mouseenter', () => li.setAttribute('aria-expanded', 'true'));
  li.addEventListener('mouseleave', () => li.setAttribute('aria-expanded', 'false'));

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    // mobile accordion toggle
    const isOpen = li.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const withinHeader = e.target.closest('.header');
  if (!withinHeader && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});


/* ===== Simple, modern slider ===== */
(function(){
  const root = document.getElementById('slider');
  if (!root) return;

  const slidesWrap = document.getElementById('slides');
  const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('dots');
  const cap = document.getElementById('sliderCaption');
  const bar = document.getElementById('progressBar');

  const AUTOPLAY_MS = 5200; // time per slide
  const TRANSITION_MS = 600; // matches CSS .6s
  let i = 0, timer = null, playing = true, touch = {x:0, y:0, t:0};

  // Create dots
  slides.forEach((_, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to slide ${idx+1}`);
    b.addEventListener('click', () => go(idx, true));
    dotsWrap.appendChild(b);
  });

  function setCaption(idx){
    const s = slides[idx];
    cap.querySelector('.cap-title').textContent = s.dataset.captionTitle || '';
    cap.querySelector('.cap-sub').textContent = s.dataset.captionSub || '';
  }

  function updateUI(){
    slidesWrap.style.transform = `translateX(${-i*100}%)`;
    slides.forEach((s, idx)=> s.classList.toggle('is-active', idx === i));
    dotsWrap.querySelectorAll('button').forEach((d, idx)=>{
      d.setAttribute('aria-current', idx===i ? 'true' : 'false');
    });
    setCaption(i);
  }

  // Autoplay progress bar
  function startBar(){
    bar.style.transitionDuration = '0ms';
    bar.style.width = '0%';
    requestAnimationFrame(()=> {
      requestAnimationFrame(()=> {
        bar.style.transitionDuration = `${AUTOPLAY_MS}ms`;
        bar.style.width = '100%';
      });
    });
  }

  function nextSlide(){ go((i+1) % slides.length); }
  function prevSlide(){ go((i-1+slides.length) % slides.length); }

  function go(idx, stopAuto){
    if (idx === i) return;
    if (stopAuto) pause();
    i = idx;
    updateUI();
    startBar();
  }

  function play(){
    playing = true;
    clearInterval(timer);
    startBar();
    timer = setInterval(nextSlide, AUTOPLAY_MS);
  }
  function pause(){
    playing = false;
    clearInterval(timer);
    bar.style.transitionDuration = '200ms';
    bar.style.width = '0%';
  }

  // Init
  updateUI(); play();

  // Controls
  next.addEventListener('click', nextSlide);
  prev.addEventListener('click', prevSlide);

  // Pause on hover/focus for accessibility
  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', ()=> playing ? play() : play()); // resume
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', ()=> play());

  // Keyboard arrows
  root.setAttribute('tabindex', '0');
  root.addEventListener('keydown', (e)=>{
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  });

  // Touch / swipe
  root.addEventListener('touchstart', (e)=>{
    const t = e.touches[0];
    touch = {x:t.clientX, y:t.clientY, t:Date.now()};
    pause();
  }, {passive:true});

  root.addEventListener('touchend', (e)=>{
    const dt = Date.now() - touch.t;
    const dx = (e.changedTouches[0].clientX - touch.x);
    const adx = Math.abs(dx);
    if (dt < 600 && adx > 40) {
      if (dx < 0) nextSlide(); else prevSlide();
    } else {
      // if not a swipe, resume
      play();
    }
  });

  // Resize fix (in case fonts/images shift)
  window.addEventListener('resize', ()=>{
    slidesWrap.style.transition = 'none';
    slidesWrap.style.transform = `translateX(${-i*100}%)`;
    setTimeout(()=> slidesWrap.style.transition = '', 0);
  });
})();
/* ===== Simple, modern slider (Assam Spotlight instance) ===== */
(function(){
  const root = document.getElementById('slider2');
  if (!root) return;

  const slidesWrap = document.getElementById('slides2');
  const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
  const prev = document.getElementById('prevBtn2');
  const next = document.getElementById('nextBtn2');
  const dotsWrap = document.getElementById('dots2');
  const cap = document.getElementById('sliderCaption2');
  const bar = document.getElementById('progressBar2');

  const AUTOPLAY_MS = 5200; // time per slide
  const TRANSITION_MS = 600; // matches CSS .6s
  let i = 0, timer = null, playing = true, touch = {x:0, y:0, t:0};

  // Create dots
  slides.forEach((_, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to slide ${idx+1}`);
    b.addEventListener('click', () => go(idx, true));
    dotsWrap.appendChild(b);
  });

  function setCaption(idx){
    const s = slides[idx];
    cap.querySelector('.cap-title').textContent = s.dataset.captionTitle || '';
    cap.querySelector('.cap-sub').textContent = s.dataset.captionSub || '';
  }

  function updateUI(){
    slidesWrap.style.transform = `translateX(${-i*100}%)`;
    slides.forEach((s, idx)=> s.classList.toggle('is-active', idx === i));
    dotsWrap.querySelectorAll('button').forEach((d, idx)=>{
      d.setAttribute('aria-current', idx===i ? 'true' : 'false');
    });
    setCaption(i);
  }

  // Autoplay progress bar
  function startBar(){
    bar.style.transitionDuration = '0ms';
    bar.style.width = '0%';
    requestAnimationFrame(()=> {
      requestAnimationFrame(()=> {
        bar.style.transitionDuration = `${AUTOPLAY_MS}ms`;
        bar.style.width = '100%';
      });
    });
  }

  function nextSlide(){ go((i+1) % slides.length); }
  function prevSlide(){ go((i-1+slides.length) % slides.length); }

  function go(idx, stopAuto){
    if (idx === i) return;
    if (stopAuto) pause();
    i = idx;
    updateUI();
    startBar();
  }

  function play(){
    playing = true;
    clearInterval(timer);
    startBar();
    timer = setInterval(nextSlide, AUTOPLAY_MS);
  }
  function pause(){
    playing = false;
    clearInterval(timer);
    bar.style.transitionDuration = '200ms';
    bar.style.width = '0%';
  }

  // Init
  updateUI(); play();

  // Controls
  next.addEventListener('click', nextSlide);
  prev.addEventListener('click', prevSlide);

  // Pause on hover/focus for accessibility
  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', ()=> playing ? play() : play()); // resume
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', ()=> play());

  // Keyboard arrows
  root.setAttribute('tabindex', '0');
  root.addEventListener('keydown', (e)=>{
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  });

  // Touch / swipe
  root.addEventListener('touchstart', (e)=>{
    const t = e.touches[0];
    touch = {x:t.clientX, y:t.clientY, t:Date.now()};
    pause();
  }, {passive:true});

  root.addEventListener('touchend', (e)=>{
    const dt = Date.now() - touch.t;
    const dx = (e.changedTouches[0].clientX - touch.x);
    const adx = Math.abs(dx);
    if (dt < 600 && adx > 40) {
      if (dx < 0) nextSlide(); else prevSlide();
    } else {
      // if not a swipe, resume
      play();
    }
  });

  // Resize fix (in case fonts/images shift)
  window.addEventListener('resize', ()=>{
    slidesWrap.style.transition = 'none';
    slidesWrap.style.transform = `translateX(${-i*100}%)`;
    setTimeout(()=> slidesWrap.style.transition = '', 0);
  });
})();
/* ===== Reveal on scroll (global .reveal) ===== */
(function(){
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => io.observe(el));
})();

/* ===== Client logos: set speeds and respect prefers-reduced-motion ===== */
(function(){
  const rows = document.querySelectorAll('.logo-row');
  if (!rows.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rows.forEach(row => {
    const speed = row.getAttribute('data-speed') || 30; // seconds for one loop
    // If user prefers reduced motion, stop auto-scroll
    row.style.setProperty('--speed', reduce ? '0s' : `${speed}s`);
    if (reduce) row.querySelector('.logo-track').style.animation = 'none';
  });
})();

/* ===== OUR SERVICES: data + rendering + modal ===== */
(function(){
  const elGrid = document.getElementById('servicesGrid');
  const modal = document.getElementById('svcModal');
  const mImg = document.getElementById('svcModalImg');
  const mTitle = document.getElementById('svcModalTitle');
  const mLead = document.getElementById('svcModalLead');
  const mBullets = document.getElementById('svcModalBullets');
  const mDetail = document.getElementById('svcModalDetail');

  if (!elGrid) return;

  // --- 9 services (sample copy — tune freely)
  const SVCS = [
    {
      id:'Content Moderation & Social Media Monitoring',
      title:'Content Moderation & Social Media Monitoring',
      img:'pic/blue2.jpg',
      lead:'Delivering end-to-end digital content integrity through human expertise and intelligent automation.',
      bullets:[
        'Creative content development',
        'Content management for digital platforms',
        'Social media monitoring, tagging, and reporting',
        'Real-time analysis and tagging of post and images',
        'Comprehensive reporting with actionable insights to help manage online reputation, ensure regulatory compliance, and bolster data-driven communication strategies'
      ],
      details:`We combine human-in-the-loop workflows with smart tooling to ensure safe, compliant, and brand-aligned digital content across platforms—backed by timely insights and robust reporting.`,
    },
    {
      id:'Data Annotation (AI/ML)',
      title:'Data Annotation (AI/ML)',
      img:'pic/98766787767878.png',
      lead:'Data tagging of multiple formats for AI/ML applications.',
      bullets:['Text annotation','	Image tagging','Audio & video labeling','Delivered for leading e-commerce and AI clients'],
      details:`Our workforce enables AI/ML model development through accurate data tagging across text, image, audio, and video. This ensures enriched datasets that enhance automation, personalization, and predictive analytics for enterprises.`,
    },
    {
      id:'Generative AI Services',
      title:'Generative AI Services',
      img:'pic/genAI.jpeg',
      lead:'Empowering your business with secure and scalable AI solutions.',
      bullets:[
        'GenAI-driven content generation for text, images, and digital assets',
        'Synthetic content detection',
        'deepfake analysis, and enhanced media authenticity',
        'Use-case design for multilingual AI',
        'Personalized user experiences',
        'Automation in support, marketing, and operations',
        'Expertise in responsible AI deployment, data governance, and ethical compliance for safe, future-ready AI adoption'
      ],
      details:`From content generation to authenticity assurance, we design and deliver responsible GenAI solutions—covering use-case design, multilingual experiences, and automation across support, marketing, and operations.`,
    },
    {
      id:'Robotic Process Automation (RPA)',
      title:'Robotic Process Automation (RPA)',
      img:'pic/blue3.jpg',  
      lead:'Automating repetitive workflows through intelligent bots.',
      bullets:['Invoice processing automation','Medical reimbursement workflows','Legacy process digitization','Expertise in Automation Anywhere Platform'],
      details:`We design and train bots to streamline finance, healthcare, and operational processes. Our RPA solutions reduce manual intervention, improve accuracy, and significantly enhance productivity for large-scale enterprises.`,
    },
    {
      id:'Voice Processes (Inbound & Outbound)',
      title:'Voice Processes (Inbound & Outbound)',
      img:'pic/voice.png',
      lead:'Multilingual voice support for customer engagement.',
      bullets:['Customer care in local languages','Tele-verification & welcome calling','Collections & tele-marketing','Banking, e-commerce, telecom, insurance coverage'],
      details:` We deliver inbound and outbound voice support, covering customer care, tele-verification, collections, and marketing in regional languages, helping enterprises meet customer expectations while achieving sales and collection targets.`,
    },
    {
      id:'Document Digitization',
      title:'Document Digitization',
      img:'pic/doc.png',  
      lead:'End-to-end digitization of global consignment notes.',
      bullets:['Processing customs consignment notes','	Coverage across 32 countries','Supports ANZ, Asia, Europe, Middle East','Delivered for a global logistics company'],
      details:`We digitize consignment notes and shipping documents across multiple regions, ensuring faster processing, compliance, and accuracy. Our services empower global logistics providers to achieve seamless cross-border operations.`,
    },
    {
      id:'Software Support Services',
      title:'Software Support Services',
      img:'pic/soft.png',
      lead:'Staffing and provisioning of software development talent.',
      bullets:['Dedicated IT staffing','Infrastructure provisioning','Cost-effective retention strategies','Tailored to IT companies'],
      details:`We provide skilled software support staff and infrastructure solutions that help IT companies reduce costs, improve retention, and maintain consistent software development and support capabilities.`,
    },
    {
      id:'Data Management & Validation',
      title:'Data Management & Validation',
      img:'pic/8989898.png',
      lead:'Reliable data validation and capture services.',
      bullets:['	Requests and form validation','Document verification','Data capture services','Delivered for finance, e-Governance, and insurance'],
      details:`Our data management and validation services ensure accuracy in processing requests, forms, and documents for enterprises in loyalty, finance, governance, and insurance, enabling seamless operations and compliance.`,
    },
    {
      id:'finance-accounting',
      title:'Finance & Accounting',
      img:'pic/finance.png',
      lead:'Comprehensive finance and accounting outsourcing services.',
      bullets:['P2P (POs, invoices, expenses, vendor reconciliation)','Order to Cash (cash posting, discounts, write-offs)','Record to Report (bank reconciliation, ad-hoc journals)','Global client coverage across Europe, US, UK, ANZ'],
      details:`We manage end-to-end finance and accounting operations including P2P, O2C, and R2R processes, enabling enterprises to streamline financial workflows, reduce errors, and maintain compliance with global standards.`,
    },
  ];

  // --- Render cards
  const makeBulletList = (arr) =>
    arr.map(txt => `<li><span class="svccard__dot"></span><span>${txt}</span></li>`).join('');

  const cardsHTML = SVCS.map(s => `
    <article class="svccard" data-svc="${s.id}">
      <div class="svccard__media">
        <img src="${s.img}" alt="${s.title}" loading="lazy" />
        ${s.badge ? `<span class="svccard__badge">${s.badge}</span>` : ''}
      </div>
      <div class="svccard__body">
        <h3 class="svccard__title">${s.title}</h3>
        <p class="svccard__desc">${s.lead}</p>
        <ul class="svccard__list">
          ${makeBulletList(s.bullets)}
        </ul>
        <div class="svccard__footer">
          <button class="svccard__btn" type="button" data-open="${s.id}" aria-haspopup="dialog" aria-controls="svcModal" aria-label="More about ${s.title}">Learn more</button>
        </div>
      </div>
    </article>
  `).join('');

  elGrid.innerHTML = cardsHTML;

  // --- Modal open/close
  let lastFocus = null;

  function openModal(svcId){
    const s = SVCS.find(x => x.id === svcId);
    if (!s) return;

    // Fill content
    mImg.src = s.img; mImg.alt = s.title;
    mTitle.textContent = s.title;
    mLead.textContent = s.lead;
    mBullets.innerHTML = s.bullets.map(b => `<li>${b}</li>`).join('');
    mDetail.innerHTML = `<p>${s.details}</p>`;

    // Show
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden','false');

    // focus management
    lastFocus = document.activeElement;
    const closeBtn = modal.querySelector('.svcmodal__close');
    closeBtn.focus();

    // prevent page scroll beneath
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';

    // restore focus
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  // Open handlers (card click or button)
  elGrid.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-open]');
    const card = e.target.closest('[data-svc]');
    if (btn) {
      openModal(btn.getAttribute('data-open'));
    } else if (card) {
      openModal(card.getAttribute('data-svc'));
    }
  });

  // Close handlers
  modal.addEventListener('click', (e)=>{
    if (e.target.matches('[data-close-modal]')) closeModal();
  });
  window.addEventListener('keydown', (e)=>{
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
  });

})();

/* ===== Leadership: data + render ===== */
(function(){
  const grid = document.getElementById('leadersGrid');
  if (!grid) return;

  // 5 leaders (sample data)
  const LEADERS = [
    {
      name: 'Murali Vullaganti',
      role: 'Co-Founder and Director ',
      photo: 'pic/Leadership Content.avif',
      linkedin: 'https://www.linkedin.com/in/murali-vullaganti-a578371a/'
    },
    {
      name: 'G Srinivasan',
      role: 'Co- Founder and Director',
      photo: 'pic/ShrinivasanCEO.jpeg',
      linkedin: 'https://www.linkedin.com/in/srinivasan-g-6b1616/'
    },
    {
      name: 'Mohamed Amersi',
      role: 'Director',
      photo: 'pic/Leadership content (1).avif',
      linkedin: 'https://www.linkedin.com/in/mohamed-amersi/'
    },
    {
      name: 'Arshad Sayyad',
      role: ' Director',
      photo: 'pic/ArshadCEO.jpeg',
      linkedin: 'https://www.linkedin.com/in/arshadsayyad/'
    },
    {
      name: 'Shobhna Gupta',
      role: 'Director',
      photo: 'pic/Leadership Ruralshores Mar 17 2023.avif',
      linkedin: 'https://www.linkedin.com/in/shobhna-gupta-99022310/'
    },
  ];

  const liIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8 8h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05C19.4 8 21 10.17 21 13.94V23h-4v-7.83c0-1.87-.03-4.28-2.61-4.28-2.61 0-3.01 2.04-3.01 4.15V23H7.99L8 8z"/>
    </svg>
  `;

  const markup = LEADERS.map(m => `
    <article class="leadcard">
      <img class="leadcard__photo" src="${m.photo}" alt="${m.name}" loading="lazy" />
      <h3 class="leadcard__name">${m.name}</h3>
      <p class="leadcard__role">${m.role}</p>
      <div class="leadcard__links">
        <a class="btn-linkedin" href="${m.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="View ${m.name} on LinkedIn">
          ${liIcon}
        </a>
      </div>
    </article>
  `).join('');

  grid.innerHTML = markup;
})();

/* ===== Executive Team: data + render (9 cards) ===== */
(function(){
  const grid = document.getElementById('executiveGrid');
  if (!grid) return;

  // 9 executives (sample data)
  const EXECUTIVES = [
    { name: 'Tarun Singhal', role: 'Group Chief Executive Officer', photo: 'misc/Tarun Singhal.jpeg', linkedin: 'https://in.linkedin.com/in/tarun-singhal-4625551' },
    { name: 'Maharaja G', role: 'Executive Vice President; Operations ', photo: 'misc/Maharaja.jpg', linkedin: 'https://www.linkedin.com/in/maharaja-gokulavasan-b0445743/' },
    { name: 'Shobhit Sharma', role: 'Head of Branding, Marketing and Communication', photo: 'misc/Shobhit Sharma.jpeg', linkedin: 'https://www.linkedin.com/in/shobhit-sharma-a6712b4a/?originalSubdomain=in' },
    { name: 'Prem Aiyappa', role: 'Head; Business Enablement', photo: 'misc/Prem Aiyappa.png', linkedin: 'https://www.linkedin.com/in/prem-aiyappa-85564323/' },
    { name: 'Himansu', role: 'Associate Vice President;Head of IT', photo: 'pic/himansu-head.jpeg', linkedin: 'https://www.linkedin.com/in/himansu-sekhar-malla-255145111/' },
    { name: 'Sindhu Girish', role: 'Associate Vice President;Head of Human Resources', photo: 'pic/sindhugirish-head.png', linkedin: 'https://www.linkedin.com/in/sindhu-girish-8a739346' },
    { name: 'Rajesh Tiwari ', role: 'Associate Vice President; Operations', photo: 'misc/Rajesh Tiwari.jpeg', linkedin: 'https://www.linkedin.com/in/rajesh-tiwari-b7b62229/?originalSubdomain=in' },
    { name: 'Ganesh Naidu', role: 'General Manager;Head of Administration & Facilities', photo: 'pic/ganeshnaidu.png', linkedin: 'https://www.linkedin.com/in/ganesh-naidu-a9058b1b1/' },
    { name: 'Raj Kumar Daheriya', role: 'Head of Service Delivery', photo: 'pic/Raj Kumar Daheriya.jpg', linkedin: 'https://www.linkedin.com/in/rajkumar-daheriya-a8019547/' },
    { name: 'Neeraj Agarwal ', role: 'Chief Executive Officer; Ruralshores Skill Academy', photo: 'misc/Neeraj photo 2.jpg', linkedin: 'https://www.linkedin.com/in/neeraj-agarwal-706343/?originalSubdomain=in' },
  ];

  const liIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8 8h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05C19.4 8 21 10.17 21 13.94V23h-4v-7.83c0-1.87-.03-4.28-2.61-4.28-2.61 0-3.01 2.04-3.01 4.15V23H7.99L8 8z"/>
    </svg>
  `;

  // Render using local photos as originally configured
  const markup = EXECUTIVES.map(m => `
    <article class=\"leadcard\">
      <div class=\"leadcard__avatar\">
        <img class=\"leadcard__photo\" src=\"${m.photo}\" alt=\"${m.name}\" loading=\"lazy\" />
      </div>
      <h3 class=\"leadcard__name\">${m.name}</h3>
      <p class=\"leadcard__role\">${m.role.replace(/;\s*/g, '<br>')}</p>
      <div class=\"leadcard__links\">
        <a class=\"btn-linkedin\" href=\"${m.linkedin}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"View ${m.name} on LinkedIn\">\n          ${liIcon}\n        </a>
      </div>
    </article>
  `).join('');

  grid.innerHTML = markup;
})();

/* ===== KPI counters (scroll into view → count up) ===== */
(function(){
  const cards = document.querySelectorAll('#stats .kpi');
  if (!cards.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el, to, {duration=1400, prefix='', suffix=''}={}){
    if (reduce) { el.textContent = `${prefix}${to}${suffix}`; return; }
    const start = 0;
    const startTime = performance.now();
    const fmt = new Intl.NumberFormat('en-IN');

    function tick(now){
      const t = Math.min(1, (now - startTime) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(start + (to - start) * eased);
      // Check if the element has data-no-format attribute to skip number formatting
      const formattedVal = el.hasAttribute('data-no-format') ? val : fmt.format(val);
      el.textContent = `${prefix}${formattedVal}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const numEl = card.querySelector('.kpi__num');
      const to = Number(numEl.getAttribute('data-count-to')) || 0;
      const prefix = numEl.getAttribute('data-prefix') || '';
      const suffix = numEl.getAttribute('data-suffix') || '';

      card.classList.add('is-visible');
      countUp(numEl, to, { duration: 1400, prefix, suffix });

      io.unobserve(card);
    });
  }, { threshold: 0.35 });

  cards.forEach(c => io.observe(c));
})();

/* ===== BLOG MAG CAROUSEL ===== */
(function(){
  const viewport = document.getElementById('blogViewport');
  const track = document.getElementById('blogTrack');
  const btnPrev = document.getElementById('blogPrev');
  const btnNext = document.getElementById('blogNext');
  const dotsWrap = document.getElementById('blogDots');

  // Modal refs
  const modal = document.getElementById('blog2Modal');
  const mImg = document.getElementById('blog2ModalImg');
  const mTitle = document.getElementById('blog2ModalTitle');
  const mMeta = document.getElementById('blog2ModalMeta');
  const mContent = document.getElementById('blog2ModalContent');
  const mLink = document.getElementById('blog2ModalLink');

  if (!viewport || !track) return;

  // Replace with your real posts
  const POSTS = [
    {
      id:'podcast1',
      title:'We Have Empowered Over 100,000+ Rural Youths | RuralShores | Tarun Singhal | Major Sunil Shetty',
      date:'2025-08-12', author:'My Startup TV', comments:0, tags:['Podcast'],
      image:'https://img.youtube.com/vi/nkSS9fLPg3I/hqdefault.jpg',
      excerpt:'Tarun Singhal discusses RuralShores’ journey empowering 100,000+ rural youths, in conversation with Major Sunil Shetty.',
      url:'https://www.youtube.com/watch?v=nkSS9fLPg3I&ab_channel=MyStartupTV',
      content:'<p>Watch on YouTube: <a href="https://www.youtube.com/watch?v=nkSS9fLPg3I&ab_channel=MyStartupTV" target="_blank" rel="noopener">We Have Empowered Over 100,000+ Rural Youths</a>.</p>'
    },
    {
      id:'post1',
      title:'From Villages to Value: Why Business Leaders Betting on Rural Workforces Are Winning Big',
      date:'2025-08-18', author:'Sonal Arora', comments:0, tags:['Insights'],
      image:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/08/Rural-Talent-Rapid-Results.png',
      excerpt:'As service businesses grapple with rising talent costs, high attrition, and urban saturation, a growing number of visionary leaders are finding competitive advantage in rural India — a serious, scalable workforce strategy.',
      url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/from-villages-to-value-why-business-leaders-betting-on-rural-workforces-are-winning-big/',
      content:'<p>Rural talent is emerging as a strategic edge for businesses seeking agility and scale. <a href="https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/from-villages-to-value-why-business-leaders-betting-on-rural-workforces-are-winning-big/" target="_blank" rel="noopener">Read full story</a>.</p>'
    },
    {
      id:'post2',
      title:'Brand Marketing – Making the Field Operations truly Worthwhile',
      date:'2025-08-13', author:'Sonal Arora', comments:0, tags:['Marketing'],
      image:'pic/skillDevImg.jpeg',
      excerpt:'Most BTL programs leak value on the ground. Real-time insights, feedback loops, and measurable outcomes can transform rural brand experiences from roulette to results.',
      url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/brand-marketing-making-the-field-operations-truly-worthwhile/',
      content:'<p>Discover how disciplined execution and data-led supervision fix rural BTL leakage. <a href="https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/brand-marketing-making-the-field-operations-truly-worthwhile/" target="_blank" rel="noopener">Read full story</a>.</p>'
    },
    {
      id:'post3',
      title:'Rural Talent, Rapid Results: How Forward, Thinking Leaders Unlock Both Agility and Impact',
      date:'2025-08-08', author:'Sonal Arora', comments:0, tags:['Strategy'],
      image:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-08-at-10.22.40.jpeg',
      excerpt:'Scale, sustainability, and speed demand fresh talent pools. Rural India offers an abundant, motivated workforce that accelerates growth with lasting impact.',
      url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/rural-talent-rapid-results/',
      content:'<p>Why leaders are moving beyond metros to unlock agility and resilience. <a href="https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/rural-talent-rapid-results/" target="_blank" rel="noopener">Read full story</a>.</p>'
    },
    {
      id:'post4',
      title:'We’re Featured on Medianews4u.',
      date:'2025-07-01', author:'Sonal Arora', comments:0, tags:['News'],
      image:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/07/Screenshot-2025-07-03-at-1.41.49%E2%80%AFAM.png',
      excerpt:'RuralShores Skills Academy featured on Medianews4U—on why many rural campaigns miss impact and how real-time insights and measurable outcomes change the game.',
      url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/were-featured-on-medianews4u-copy/',
      content:'<p>Coverage on elevating rural campaign effectiveness with better design and data. <a href="https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/were-featured-on-medianews4u-copy/" target="_blank" rel="noopener">Read full story</a>.</p>'
    },
    {
      id:'post5',
      title:'Kamlesh’s Role in Shaping Careers and Confidence in Rural India.',
      date:'2025-06-30', author:'Sonal Arora', comments:0, tags:['People'],
      image:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/06/Employability-1-1-e1751264390778.png',
      excerpt:'Meet Kamlesh, a BFSI Trainer preparing rural youth for careers with a blend of core skills and confidence-building—opening doors to opportunity across India.',
      url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/',
      content:'<p>A look at training that blends BFSI skills with communication and workplace readiness. <a href="https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/" target="_blank" rel="noopener">Read full story</a>.</p>'
    },
    
  ];

  // Helpers
  const pad2 = n => String(n).padStart(2,'0');
  const dateParts = iso => {
    const d = new Date(iso);
    return {
      day: pad2(d.getDate()),
      mon: d.toLocaleString('en-GB', { month:'short' })
    };
  };

  // Render cards
  track.innerHTML = POSTS.map(p=>{
    const {day, mon} = dateParts(p.date);
    return `
      <article class="blog2__card" role="listitem" data-id="${p.id}">
        <div class="blog2__media">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <div class="blog2__grad"></div>
          <div class="badge"><strong>${day}</strong>${mon}</div>
        </div>
        <div class="blog2__body">
          <p class="meta">By ${p.author}</p>
          <h3 class="blog2__title">${p.title}</h3>
          <p class="blog2__excerpt">${p.excerpt}</p>
          <div class="blog2__footer">
            <a class="link-more" href="${p.url}" target="_blank" rel="noopener">Read More →</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Ensure Read More links are clickable: stop viewport drag handlers from intercepting
  track.querySelectorAll('a.link-more').forEach(a => {
    a.addEventListener('pointerdown', e => e.stopPropagation());
    a.addEventListener('pointermove', e => e.stopPropagation());
    a.addEventListener('click', e => {
      // Let the browser navigate normally
    });
  });

  // Pagination dots (by viewport "page")
  function pageSize(){ // how many cards fit
    const card = track.querySelector('.blog2__card');
    if (!card) return 1;
    const vw = viewport.clientWidth;
    const cw = card.getBoundingClientRect().width + 16; // card + gap
    return Math.max(1, Math.floor(vw / cw));
  }
  function pagesTotal(){
    const count = POSTS.length;
    const per = pageSize();
    return Math.max(1, Math.ceil(count / per));
  }
  function currentPage(){
    const x = viewport.scrollLeft;
    const vw = viewport.clientWidth;
    return Math.round(x / vw) + 1;
  }
  function renderDots(){
    const total = pagesTotal();
    dotsWrap.innerHTML = Array.from({length: total}, (_,i)=>`<button type="button" data-page="${i+1}" aria-current="${i===0?'true':'false'}"></button>`).join('');
  }
  function updateDots(){
    const cur = currentPage();
    dotsWrap.querySelectorAll('button').forEach((b,i)=> b.setAttribute('aria-current', String(i+1===cur)));
  }

  // Scrolling
  function scrollByPage(dir){
    const x = viewport.scrollLeft;
    const vw = viewport.clientWidth;
    viewport.scrollTo({ left: x + dir*vw, behavior: 'smooth' });
  }

  btnPrev.addEventListener('click', ()=> scrollByPage(-1));
  btnNext.addEventListener('click', ()=> scrollByPage(1));
  viewport.addEventListener('scroll', ()=> updateDots());
  window.addEventListener('resize', ()=> { renderDots(); updateDots(); });

  // Dots click
  dotsWrap.addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-page]');
    if (!btn) return;
    const page = Number(btn.dataset.page);
    const vw = viewport.clientWidth;
    viewport.scrollTo({ left: (page-1)*vw, behavior:'smooth' });
  });

  // Drag / swipe
  let dragging = false, startX = 0, startScroll = 0;
  viewport.addEventListener('pointerdown', (e)=>{ dragging=true; startX=e.clientX; startScroll=viewport.scrollLeft; viewport.setPointerCapture(e.pointerId); });
  viewport.addEventListener('pointermove', (e)=>{ if(!dragging) return; const dx=e.clientX-startX; viewport.scrollLeft=startScroll-dx; });
  viewport.addEventListener('pointerup', ()=> dragging=false);
  viewport.addEventListener('pointercancel', ()=> dragging=false);

  // Autoplay (pause on hover)
  let auto = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(){
    if (reduce) return;
    stop();
    auto = setInterval(()=> {
      const vw = viewport.clientWidth;
      const max = track.scrollWidth - vw - 2;
      if (viewport.scrollLeft >= max) viewport.scrollTo({ left: 0, behavior: 'smooth' });
      else scrollByPage(1);
    }, 4500);
  }
  function stop(){ if (auto) clearInterval(auto); }
  viewport.addEventListener('mouseenter', stop);
  viewport.addEventListener('mouseleave', play);

  // Modal (quick-read)
  let lastFocus = null;
  function openModal(postId){
    const p = POSTS.find(x=>x.id===postId);
    if(!p) return;
    mImg.src = p.image; mImg.alt = p.title;
    mTitle.textContent = p.title;
    mMeta.textContent = `By ${p.author} • ${pad2(p.comments)} comments`;
    mContent.innerHTML = p.content;
    mLink.href = p.url || '#';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden','false');
    lastFocus = document.activeElement;
    modal.querySelector('.blog2modal__close').focus();
    document.documentElement.style.overflow='hidden';
  }
  function closeModal(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  // Modal disabled for blog cards; navigation handled by explicit Read More links.
  modal.addEventListener('click', (e)=>{ if (e.target.matches('[data-close-modal]')) closeModal(); });
  window.addEventListener('keydown', (e)=>{ if (modal.classList.contains('is-open') && e.key==='Escape') closeModal(); });

  // Init
  renderDots(); updateDots(); play();
})();


/* ===== Blog2: parallax & tilt (eye-candy) ===== */
(function(){
  const track = document.getElementById('blogTrack');
  if (!track) return;

  const maxTilt = 6;      // degrees
  const imgParallax = 10; // px

  function applyTilt(card, e){
    const rect = card.getBoundingClientRect();
    const cx = e.clientX ?? (e.touches && e.touches[0].clientX);
    const cy = e.clientY ?? (e.touches && e.touches[0].clientY);
    if (cx == null) return;
    const x = (cx - rect.left) / rect.width;   // 0..1
    const y = (cy - rect.top) / rect.height;   // 0..1
    const rx = (0.5 - y) * maxTilt;
    const ry = (x - 0.5) * maxTilt;
    card.style.transform = `translateY(-4px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    const img = card.querySelector('.blog2__media img');
    if (img) img.style.transform = `translate(${(0.5 - x) * imgParallax}px, ${(0.5 - y) * imgParallax}px) scale(1.08)`;
  }
  function resetTilt(card){
    card.style.transform = '';
    const img = card.querySelector('.blog2__media img');
    if (img) img.style.transform = 'scale(1.05)';
  }

  track.addEventListener('pointermove', (e)=>{
    const card = e.target.closest('.blog2__card');
    if (!card) return;
    applyTilt(card, e);
  });
  ['pointerleave','pointercancel'].forEach(evt=>{
    track.addEventListener(evt, (e)=>{
      const card = e.target.closest?.('.blog2__card') || track.querySelector('.blog2__card:hover');
      if (card) resetTilt(card);
    });
  });

  // Respect reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    track.querySelectorAll('.blog2__card').forEach(resetTilt);
  }
})();


// ===== Contact Form: validation + demo submit + toast =====
(() => {
    const form = document.getElementById('contactForm');
    if (!form) return;
  
    const btn  = document.getElementById('sendBtn');
    const toast = document.getElementById('cToast');
    const toastText = document.getElementById('cToastText');
  
    const fields = {
      fullName:  form.querySelector('#fullName'),
      email:     form.querySelector('#email'),
      phone:     form.querySelector('#phone'),
      company:   form.querySelector('#company'),
      service:   form.querySelector('#service'),
      message:   form.querySelector('#message'),
      consent:   form.querySelector('#consent')
    };
  
    function setError(input, msg){
      const wrap = input.closest('.field') || form.querySelector('[data-for="consent"]')?.parentElement;
      if (wrap) {
        wrap.classList.add('invalid');
        const err = wrap.querySelector('.error') || form.querySelector(`[data-for="${input.id}"]`);
        if (err) err.textContent = msg || 'Required';
      }
    }
    function clearError(input){
      const wrap = input.closest('.field') || form.querySelector('[data-for="consent"]')?.parentElement;
      if (wrap){
        wrap.classList.remove('invalid');
        const err = wrap.querySelector('.error') || form.querySelector(`[data-for="${input.id}"]`);
        if (err) err.textContent = '';
      }
    }
    function emailOK(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    function phoneOK(v){ return !v || /^[\d+\-\s()]{7,20}$/.test(v); }
  
    // floating labels need :placeholder-shown trick
    Object.values(fields).forEach(el => {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.setAttribute('placeholder',' ');
    });
  
    form.addEventListener('input', e => {
      const el = e.target;
      if (el.matches('input, textarea, select')) clearError(el);
    });
  
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
  
      let ok = true;
      if (!fields.fullName.value.trim()){ setError(fields.fullName, 'Please enter your full name'); ok = false; }
      if (!emailOK(fields.email.value.trim())){ setError(fields.email, 'Enter a valid email'); ok = false; }
      if (!phoneOK(fields.phone.value.trim())){ setError(fields.phone, 'Enter a valid phone'); ok = false; }
      if (!fields.service.value){ setError(fields.service, 'Select a service'); ok = false; }
      if (!fields.message.value.trim()){ setError(fields.message, 'Please tell us about your requirements'); ok = false; }
      if (!fields.consent.checked){ form.querySelector('[data-for="consent"]').textContent = 'Please agree before sending'; ok = false; }
      else form.querySelector('[data-for="consent"]').textContent = '';
  
      if (!ok) return;
  
      // Demo async submit — replace URL with your backend or Formspree/Netlify endpoint
      btn.disabled = true; btn.style.opacity = .8; btn.textContent = 'Sending…';
      try{
        // Example payload
        const payload = {
          fullName: fields.fullName.value.trim(),
          email: fields.email.value.trim(),
          phone: fields.phone.value.trim(),
          company: fields.company.value.trim(),
          service: fields.service.value,
          message: fields.message.value.trim()
        };
  
        // Replace with your endpoint:
        // await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  
        await new Promise(r => setTimeout(r, 900)); // demo delay
  
        toastText.textContent = 'Thanks! We’ve received your message.';
        toast.classList.add('show');
        setTimeout(()=> toast.classList.remove('show'), 3200);
        form.reset();
      }catch(err){
        toastText.textContent = 'Oops! Something went wrong. Please try again.';
        toast.classList.add('show');
        setTimeout(()=> toast.classList.remove('show'), 3200);
      }finally{
        btn.disabled = false; btn.style.opacity = 1; btn.textContent = 'Send Message';
      }
    });
  })();

/* ===== Newsroom: search + filter + pagination (scoped) ===== */
(function(){
  const grid = document.getElementById('newsGrid');
  if (!grid) return; // Only on NewsRoom.html

  const inpSearch = document.getElementById('newsSearch');
  const selCat = document.getElementById('newsCategory');
  const pager = document.getElementById('newsPager');
  const results = document.getElementById('newsResults');

  // Sample data — replace/add with real newsroom items
  const NEWS = [
    
    { id:'n4', title:'From Villages to Value: Rural Workforces Win', date:'2025-08-18', cat:'insights', img:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/08/Rural-Talent-Rapid-Results.png',
      excerpt:'Rural talent is emerging as a strategic edge for businesses seeking agility and scale.', url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/from-villages-to-value-why-business-leaders-betting-on-rural-workforces-are-winning-big/' },
    { id:'n5', title:'Brand Marketing – Making Field Ops Worthwhile', date:'2025-08-13', cat:'insights', img:'pic/skillDevImg.jpeg',
      excerpt:'Real-time insights and measurable outcomes transform rural brand experiences from roulette to results.', url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/brand-marketing-making-the-field-operations-truly-worthwhile/' },
    { id:'n6', title:'We’re Featured on Medianews4u', date:'2025-07-01', cat:'press', img:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/07/Screenshot-2025-07-03-at-1.41.49%E2%80%AFAM.png',
      excerpt:'Coverage on elevating rural campaign effectiveness with better design and data.', url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/were-featured-on-medianews4u-copy/' },
    { id:'n7', title:'Kamlesh’s Role in Shaping Careers', date:'2025-06-30', cat:'people', img:'https://www.ruralshoresskillsacademy.com/wp-content/uploads/2025/06/Employability-1-1-e1751264390778.png',
      excerpt:'Meet Kamlesh, a BFSI Trainer preparing rural youth for careers with a blend of core skills and confidence-building.', url:'https://www.ruralshoresskillsacademy.com/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/kamleshs-role-in-shaping-careers-and-confidence-in-rural-india/' },
    ];

  // State
  let q = '';
  let cat = 'all';

  function fmtDate(iso){
    try{ const d = new Date(iso); return d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }); }
    catch{ return iso; }
  }

  function cardHTML(n){
    return `
      <article class="svccard" role="listitem">
        <div class="svccard__media">
          <img src="${n.img}" alt="${n.title}" loading="lazy" />
        </div>
        <div class="svccard__body">
          <p class="meta">${fmtDate(n.date)} • ${label(n.cat)}</p>
          <h3 class="svccard__title">${n.title}</h3>
          <p class="svccard__desc">${n.excerpt}</p>
          <div class="svccard__footer">
            <a class="link-more" href="${n.url}" target="_blank" rel="noopener">Read More →</a>
          </div>
        </div>
      </article>
    `;
  }

  function label(v){
    switch(v){
      case 'press': return 'Press Release';
      case 'announcement': return 'Announcement';
      case 'insights': return 'Insights';
      case 'people': return 'People';
      default: return 'News';
    }
  }

  function filterData(){
    const term = q.trim().toLowerCase();
    return NEWS.filter(n => (cat==='all' || n.cat===cat) && (
      !term || n.title.toLowerCase().includes(term) || n.excerpt.toLowerCase().includes(term)
    ));
  }

  function render(){
    const items = filterData();
    const total = items.length;

    // Render ALL items; no pagination
    grid.innerHTML = items.map(cardHTML).join('');
    results.textContent = total ? `${total} result${total>1?'s':''}` : 'No results';

    // Remove pager controls
    pager.innerHTML = '';
  }

  // Events
  if (inpSearch){
    inpSearch.setAttribute('placeholder',' '); // ensure floating label works
    inpSearch.addEventListener('input', (e)=> { q = e.target.value; render(); });
  }
  if (selCat){
    selCat.addEventListener('change', (e)=> {
      const v = e.target.value;
      cat = (v && v !== '') ? v : 'all';
      render();
    });
    // default to All if unchanged
    if (!selCat.value || selCat.value === '') selCat.value = 'all';
  }

  // Initial render
  render();
})();