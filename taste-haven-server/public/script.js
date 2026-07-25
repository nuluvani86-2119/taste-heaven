/* ==========================================================
   TASTE HAVEN — script.js
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Data ---------------- */
  const dishes = [
    { name:'Butter Chicken', desc:'Tandoor-charred chicken in a velvety tomato-cashew gravy.', price:'$18', img:'https://images.pexels.com/photos/29685054/pexels-photo-29685054.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Chicken Biryani', desc:'Dum-cooked basmati layered with saffron and slow-braised chicken.', price:'$21', img:'https://images.pexels.com/photos/4224314/pexels-photo-4224314.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Margherita Pizza', desc:'Wood-fired dough, San Marzano tomato, buffalo mozzarella, basil.', price:'$16', img:'https://images.pexels.com/photos/14590497/pexels-photo-14590497.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Grilled Steak', desc:'Char-grilled ribeye finished with rosemary butter and jus.', price:'$34', img:'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Sushi Platter', desc:'Chef\'s selection of nigiri and maki with wasabi and pickled ginger.', price:'$28', img:'https://images.pexels.com/photos/2098134/pexels-photo-2098134.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Veg Burger', desc:'Grilled vegetable patty, aged cheddar, house sauce, brioche bun.', price:'$14', img:'https://images.pexels.com/photos/3607284/pexels-photo-3607284.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Pasta Alfredo', desc:'Silky parmesan cream, fettuccine, cracked pepper, fresh herbs.', price:'$19', img:'https://images.pexels.com/photos/11220209/pexels-photo-11220209.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name:'Chocolate Lava Cake', desc:'Warm dark chocolate cake with a molten center, vanilla bean gelato.', price:'$12', img:'https://images.pexels.com/photos/2144200/pexels-photo-2144200.jpeg?auto=compress&cs=tinysrgb&w=800' },
  ];

  const menuData = {
    starters: [
      { name:'Truffle Arancini', desc:'Crisp risotto balls, black truffle, parmesan fonduta.', price:'$14' },
      { name:'Seared Scallops', desc:'Cauliflower purée, brown butter, crispy pancetta.', price:'$19' },
      { name:'Burrata & Heirloom Tomato', desc:'Basil oil, aged balsamic, sourdough crisp.', price:'$16' },
      { name:'Tandoori Prawns', desc:'Charred jumbo prawns, mint chutney, lime.', price:'$18' },
    ],
    main: [
      { name:'Saffron Risotto', desc:'Arborio rice, saffron, parmesan, gremolata.', price:'$24' },
      { name:'Lamb Rack', desc:'Herb-crusted, red wine jus, roasted root vegetables.', price:'$36' },
      { name:'Butter Chicken', desc:'Tandoor chicken, tomato-cashew gravy, basmati rice.', price:'$22' },
      { name:'Pan-Seared Salmon', desc:'Lemon beurre blanc, asparagus, crushed potatoes.', price:'$27' },
    ],
    desserts: [
      { name:'Chocolate Lava Cake', desc:'Molten center, vanilla bean gelato.', price:'$12' },
      { name:'Crème Brûlée', desc:'Madagascar vanilla, caramelized sugar crust.', price:'$11' },
      { name:'Pistachio Kulfi', desc:'Traditional Indian ice cream, rose syrup.', price:'$10' },
      { name:'Tiramisu', desc:'Espresso-soaked ladyfingers, mascarpone cream.', price:'$11' },
    ],
    beverages: [
      { name:'Saffron Rose Lassi', desc:'Yogurt, saffron, rose water, pistachio.', price:'$7' },
      { name:'Signature Old Fashioned', desc:'Bourbon, gold-dust bitters, orange oil.', price:'$16' },
      { name:'Masala Chai', desc:'Slow-brewed spiced tea, steamed milk.', price:'$6' },
      { name:'Fresh Watermelon Cooler', desc:'Mint, lime, sparkling water.', price:'$8' },
    ],
  };

  const galleryImages = [
    { img:'https://images.pexels.com/photos/29685054/pexels-photo-29685054.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/4224314/pexels-photo-4224314.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/14590497/pexels-photo-14590497.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/2098134/pexels-photo-2098134.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/3607284/pexels-photo-3607284.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/11220209/pexels-photo-11220209.jpeg?auto=compress&cs=tinysrgb&w=700' },
    { img:'https://images.pexels.com/photos/2144200/pexels-photo-2144200.jpeg?auto=compress&cs=tinysrgb&w=700' },
  ];

  const reviews = [
    { name:'Amelia Ross', text:'Every course felt intentional. The lobster biryani alone is worth the reservation.', photo:'https://randomuser.me/api/portraits/women/44.jpg' },
    { name:'James Whitfield', text:'Service was flawless and the ambiance is unmatched. Our new anniversary spot.', photo:'https://randomuser.me/api/portraits/men/32.jpg' },
    { name:'Priya Nair', text:'Authentic flavors, beautifully modern presentation. The butter chicken is unreal.', photo:'https://randomuser.me/api/portraits/women/68.jpg' },
    { name:'Marco Alviano', text:'The pasta alfredo rivals anything I\'ve had in Rome. Genuinely impressive kitchen.', photo:'https://randomuser.me/api/portraits/men/76.jpg' },
    { name:'Sofia Bennett', text:'Warm, elegant, and the lava cake is a must. Already planning our next visit.', photo:'https://randomuser.me/api/portraits/women/21.jpg' },
    { name:'David Okafor', text:'From the bread to the espresso, every detail was considered. Superb experience.', photo:'https://randomuser.me/api/portraits/men/54.jpg' },
  ];

  /* ---------------- Render: Dishes ---------------- */
  const dishGrid = document.getElementById('dishGrid');
  dishGrid.innerHTML = dishes.map(d => `
    <article class="dish-card reveal-up">
      <div class="dish-img-wrap">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <span class="dish-price-tag">${d.price}</span>
      </div>
      <div class="dish-body">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <div class="dish-rating" aria-label="Rated 5 out of 5">★★★★★</div>
        <button class="dish-order-btn ripple">Order Now</button>
      </div>
    </article>
  `).join('');

  /* ---------------- Render: Menu ---------------- */
  const menuList = document.getElementById('menuList');
  function renderMenu(cat){
    menuList.innerHTML = menuData[cat].map((item, i) => `
      <div class="menu-item" style="animation-delay:${i * 0.07}s">
        <div>
          <h4 class="menu-item-name">${item.name}</h4>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
        <span class="menu-item-price">${item.price}</span>
      </div>
    `).join('');
  }
  renderMenu('starters');
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.cat);
    });
  });

  /* ---------------- Render: Gallery ---------------- */
  const galleryGrid = document.getElementById('galleryGrid');
  galleryGrid.innerHTML = galleryImages.map(g => `
    <div class="gallery-item">
      <img src="${g.img}" alt="Taste Haven gallery photo" loading="lazy">
      <span class="gallery-zoom">&#128269;</span>
    </div>
  `).join('');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('active'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('active'); });

  /* ---------------- Render: Reviews (duplicated for seamless marquee) ---------------- */
  const reviewTrack = document.getElementById('reviewTrack');
  const reviewCardHTML = r => `
    <div class="review-card">
      <div class="review-top">
        <img class="review-avatar" src="${r.photo}" alt="${r.name}" loading="lazy">
        <div>
          <p class="review-name">${r.name}</p>
          <div class="review-stars" aria-label="5 star rating">★★★★★</div>
        </div>
      </div>
      <p class="review-text">"${r.text}"</p>
    </div>`;
  reviewTrack.innerHTML = reviews.map(reviewCardHTML).join('') + reviews.map(reviewCardHTML).join('');

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const scrollProgress = document.getElementById('scrollProgress');

  function onScroll(){
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 40);
    backToTop.classList.toggle('show', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    // Parallax hero
    heroBg && (heroBg.style.transform = `translateY(${scrollY * 0.25}px)`);
  }
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  backToTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  /* ---------------- Hamburger menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  }));

  /* ---------------- Scroll reveal (IntersectionObserver) ---------------- */
  const revealTargets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .dish-card, .gallery-item');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15 });
  revealTargets.forEach(el => io.observe(el));

  /* ---------------- Animated counters ---------------- */
  const counters = document.querySelectorAll('.counter');
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        animateCounter(entry.target);
        counterIO.unobserve(entry.target);
      }
    });
  }, { threshold:0.5 });
  counters.forEach(c => counterIO.observe(c));

  function animateCounter(el){
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Button ripple effect ---------------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.style.position = btn.style.position || 'relative';
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------------- Reservation form ---------------- */
  const reservationForm = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');
  reservationForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!reservationForm.checkValidity()){
      reservationForm.reportValidity();
      return;
    }
    const submitBtn = reservationForm.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const payload = {
      name: reservationForm.name.value.trim(),
      email: reservationForm.email.value.trim(),
      phone: reservationForm.phone.value.trim(),
      guests: reservationForm.guests.value,
      date: reservationForm.date.value,
      time: reservationForm.time.value,
    };

    try{
      const res = await fetch('/api/reservations', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok){
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Reservation failed.');
      }
      formSuccess.textContent = "Thank you — your table request has been received. Check your email for confirmation.";
      formSuccess.classList.add('show');
      reservationForm.reset();
    }catch(err){
      formSuccess.textContent = err.message || 'Something went wrong. Please try again or call us directly.';
      formSuccess.style.color = '#e07a6b';
      formSuccess.classList.add('show');
    }finally{
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
      setTimeout(() => {
        formSuccess.classList.remove('show');
        formSuccess.style.color = '';
      }, 7000);
    }
  });

  /* ---------------- Newsletter form ---------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');
  newsletterForm.addEventListener('submit', async e => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    try{
      const res = await fetch('/api/newsletter', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok){
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Subscription failed.');
      }
      newsletterSuccess.textContent = 'Subscribed! Welcome to the table.';
      newsletterSuccess.classList.add('show');
      newsletterForm.reset();
    }catch(err){
      newsletterSuccess.textContent = err.message || 'Something went wrong. Please try again.';
      newsletterSuccess.classList.add('show');
    }finally{
      setTimeout(() => newsletterSuccess.classList.remove('show'), 5000);
    }
  });

  /* ---------------- Cursor glow (desktop) ---------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  window.addEventListener('mousemove', e => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  });

  /* ---------------- Footer year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Min date for reservation ---------------- */
  const dateInput = document.getElementById('resDate');
  if (dateInput){
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

});
