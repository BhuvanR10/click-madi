/* ==========================================================================
   Click Madi - Visual Production & Events
   Ultra-Luxury Studio Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Cinematic Brand Intro Splash Screen Reveal (Aperture, Radar Ring, Sound)
  const introSplash = document.getElementById('brandIntroSplash');
  const introInitialHTML = introSplash ? introSplash.innerHTML : '';

  // Audio Context Manager (Unlocks smoothly on first user touch/click for browser autoplay policy)
  let sharedAudioCtx = null;
  function getAudioContext() {
    if (!sharedAudioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  }

  // Pre-warm audio context on any user interaction
  ['pointerdown', 'touchstart', 'mousedown', 'keydown', 'click'].forEach(evt => {
    window.addEventListener(evt, () => {
      getAudioContext();
    }, { once: false, passive: true });
  });

  // ==========================================================================
  // Ultra-Realistic Studio Camera Shutter + Xenon Strobe Flash Audio Engine
  // Layer 1: High-voltage Xenon arc ionization crack ("POP") & air displacement
  // Layer 2: Mechanical reflex mirror slap & front curtain release ("Ka-")
  // Layer 3: Rear curtain snap & aperture blade lock ("-chick" at +48ms)
  // Layer 4: Iconic studio flash capacitor recharge whine ("zz-eeeeee...")
  // ==========================================================================
  function playRealisticCameraFlashSound() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;

      // Noise buffer for mechanical shutter grit & xenon arc discharge
      const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.18), ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.025));
      }

      // --- Layer 1: Xenon Strobe Discharge Arc "POP" ---
      const flashNoise = ctx.createBufferSource();
      flashNoise.buffer = noiseBuffer;
      const flashFilter = ctx.createBiquadFilter();
      flashFilter.type = 'bandpass';
      flashFilter.frequency.setValueAtTime(1600, now);
      flashFilter.Q.setValueAtTime(2.2, now);
      const flashGain = ctx.createGain();
      flashGain.gain.setValueAtTime(0.85, now);
      flashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      flashNoise.connect(flashFilter);
      flashFilter.connect(flashGain);
      flashGain.connect(ctx.destination);
      flashNoise.start(now);
      flashNoise.stop(now + 0.035);

      // Low thump of the air pressure displacement from flash arc
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = 'sine';
      thumpOsc.frequency.setValueAtTime(140, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(32, now + 0.045);
      thumpGain.gain.setValueAtTime(0.55, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      thumpOsc.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.05);

      // --- Layer 2: Mechanical Reflex Mirror Slap & Front Curtain ("Ka-") ---
      const mirrorOsc = ctx.createOscillator();
      const mirrorGain = ctx.createGain();
      mirrorOsc.type = 'triangle';
      mirrorOsc.frequency.setValueAtTime(880, now);
      mirrorOsc.frequency.exponentialRampToValueAtTime(160, now + 0.04);
      mirrorGain.gain.setValueAtTime(0.45, now);
      mirrorGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      mirrorOsc.connect(mirrorGain);
      mirrorGain.connect(ctx.destination);
      mirrorOsc.start(now);
      mirrorOsc.stop(now + 0.048);

      // --- Layer 3: Rear Curtain Snap & Metal Latch ("-chick" at +48ms) ---
      const curtainTime = now + 0.048;
      const curtainOsc = ctx.createOscillator();
      const curtainGain = ctx.createGain();
      curtainOsc.type = 'sine';
      curtainOsc.frequency.setValueAtTime(560, curtainTime);
      curtainOsc.frequency.exponentialRampToValueAtTime(90, curtainTime + 0.05);
      curtainGain.gain.setValueAtTime(0.4, curtainTime);
      curtainGain.gain.exponentialRampToValueAtTime(0.001, curtainTime + 0.05);
      curtainOsc.connect(curtainGain);
      curtainGain.connect(ctx.destination);
      curtainOsc.start(curtainTime);
      curtainOsc.stop(curtainTime + 0.055);

      // Mechanical metal click for curtain closure
      const latchNoise = ctx.createBufferSource();
      latchNoise.buffer = noiseBuffer;
      const latchFilter = ctx.createBiquadFilter();
      latchFilter.type = 'bandpass';
      latchFilter.frequency.setValueAtTime(3200, curtainTime);
      latchFilter.Q.setValueAtTime(3.8, curtainTime);
      const latchGain = ctx.createGain();
      latchGain.gain.setValueAtTime(0.35, curtainTime);
      latchGain.gain.exponentialRampToValueAtTime(0.001, curtainTime + 0.038);
      latchNoise.connect(latchFilter);
      latchFilter.connect(latchGain);
      latchGain.connect(ctx.destination);
      latchNoise.start(curtainTime);
      latchNoise.stop(curtainTime + 0.045);

      // --- Layer 4: Iconic Studio Strobe Capacitor Recharge Whine ("zz-eeeeee...") ---
      const whineTime = now + 0.10;
      const whineOsc = ctx.createOscillator();
      const whineGain = ctx.createGain();
      whineOsc.type = 'sine';
      whineOsc.frequency.setValueAtTime(3400, whineTime);
      whineOsc.frequency.exponentialRampToValueAtTime(9800, whineTime + 0.65);
      whineGain.gain.setValueAtTime(0.001, whineTime);
      whineGain.gain.linearRampToValueAtTime(0.075, whineTime + 0.09);
      whineGain.gain.exponentialRampToValueAtTime(0.0005, whineTime + 0.65);
      whineOsc.connect(whineGain);
      whineGain.connect(ctx.destination);
      whineOsc.start(whineTime);
      whineOsc.stop(whineTime + 0.68);

    } catch (e) {
      // Audio autoplay fallback
    }
  }

  // Camera Flash Audio & Transition Controller
  const cameraFlash = document.getElementById('cameraFlash');
  const flashAudio = document.getElementById('cameraFlashAudio');

  function playFlashSound() {
    let played = false;
    if (flashAudio) {
      try {
        flashAudio.currentTime = 0;
        const p = flashAudio.play();
        if (p !== undefined) {
          p.then(() => {
            played = true;
          }).catch(() => {
            // Autoplay policy fallback to Web Audio synth
            playRealisticCameraFlashSound();
          });
        }
      } catch (e) {
        playRealisticCameraFlashSound();
      }
    } else {
      playRealisticCameraFlashSound();
    }
  }

  function triggerCameraFlash() {
    if (!cameraFlash) return;
    cameraFlash.classList.remove('flash-active');
    void cameraFlash.offsetWidth; // Force reflow
    cameraFlash.classList.add('flash-active');
  }

  let introTimer = null;

  function dismissIntro() {
    const splash = document.getElementById('brandIntroSplash');
    if (!splash || splash.classList.contains('fade-out')) return;

    // 1. Fire studio camera shutter + flash sound (HTML5 audio + Web Audio fallback)
    playFlashSound();

    // 2. Fire high-impact camera flash effect
    triggerCameraFlash();

    // 3. Right as the flash bursts (at 45ms), fade out intro splash and reveal landing page
    setTimeout(() => {
      splash.classList.add('fade-out');

      const hero = document.getElementById('hero');
      if (hero) {
        hero.classList.remove('landing-reveal-active');
        void hero.offsetWidth; // Force reflow
        hero.classList.add('landing-reveal-active');
      }
    }, 45);

    // 4. Hide intro splash completely after flash dissolves
    setTimeout(() => {
      splash.style.display = 'none';
    }, 700);
  }

  function replayIntro() {
    const splash = document.getElementById('brandIntroSplash');
    if (!splash) return;
    if (introTimer) clearTimeout(introTimer);

    const hero = document.getElementById('hero');
    if (hero) hero.classList.remove('landing-reveal-active');

    // Re-inject pristine HTML to restart all CSS keyframe animations fresh
    splash.innerHTML = introInitialHTML;
    splash.classList.remove('fade-out');
    splash.style.display = 'flex';

    const freshProgress = splash.querySelector('#introProgressFill');
    if (freshProgress) {
      freshProgress.style.width = '0%';
      setTimeout(() => {
        freshProgress.style.width = '100%';
      }, 50);
    }

    const freshSnap = splash.querySelector('#introSnapBtn');
    if (freshSnap) {
      freshSnap.onclick = (e) => {
        e.stopPropagation();
        if (introTimer) clearTimeout(introTimer);
        dismissIntro();
      };
    }

    // Auto dismiss with camera flash after distinct hold time (~2.6s total)
    introTimer = setTimeout(dismissIntro, 2600);

    // Re-bind click to skip immediately with flash
    splash.onclick = () => {
      if (introTimer) clearTimeout(introTimer);
      dismissIntro();
    };
  }

  // Initial auto run on page load
  if (introSplash) {
    const initialProgress = introSplash.querySelector('#introProgressFill');
    if (initialProgress) {
      setTimeout(() => {
        initialProgress.style.width = '100%';
      }, 50);
    }

    const snapBtn = introSplash.querySelector('#introSnapBtn');
    if (snapBtn) {
      snapBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (introTimer) clearTimeout(introTimer);
        dismissIntro();
      });
    }

    introTimer = setTimeout(dismissIntro, 2600);

    introSplash.addEventListener('click', () => {
      if (introTimer) clearTimeout(introTimer);
      dismissIntro();
    });
  }

  // Allow replaying the cinematic logo intro anytime by clicking the navbar logo disc or brand group
  const navBrandTrigger = document.querySelector('.nav-brand-group');
  if (navBrandTrigger) {
    navBrandTrigger.setAttribute('title', 'Replay cinematic brand intro');
    navBrandTrigger.style.cursor = 'pointer';
    navBrandTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      replayIntro();
    });
  }

  // 2. Mobile Nav Drawer Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // 3. Custom Magnetic Cursor & Spring Follower
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  if (cursor && follower && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function renderFollower() {
      followerX += (mouseX - followerX) * 0.16;
      followerY += (mouseY - followerY) * 0.16;
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
      requestAnimationFrame(renderFollower);
    }
    requestAnimationFrame(renderFollower);

    const hoverTargets = document.querySelectorAll('a, button, .index-row, .grid-card, .cinema-letterbox, .chip-btn, .film-frame-card, .ba-slider-container');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        follower.classList.add('hovered');
        if (el.closest('.index-row') || el.closest('.grid-card') || el.closest('.film-frame-card')) {
          follower.textContent = 'VIEW';
        } else if (el.closest('.cinema-letterbox') || el.closest('.btn-hero-reel')) {
          follower.textContent = 'PLAY';
        } else if (el.closest('.ba-slider-container')) {
          follower.textContent = 'DRAG';
        } else {
          follower.textContent = '';
        }
      });
      el.addEventListener('mouseleave', () => {
        follower.classList.remove('hovered');
        follower.textContent = '';
      });
    });
  }

  // 4. Hero Visual Carousel Slider
  const heroSlides = document.querySelectorAll('.hero-carousel-slide');
  let currentSlide = 0;
  const totalSlides = heroSlides.length;

  if (totalSlides > 1) {
    setInterval(() => {
      heroSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % totalSlides;
      heroSlides[currentSlide].classList.add('active');
    }, 5500);
  }


  // 6. Projects Exhibition Database (Authentic South Indian & Indian Weddings)
  const projects = [
    {
      id: "01",
      title: "Royal Leela Palace Muhurtham",
      category: "weddings",
      catName: "Traditional Muhurtham",
      location: "The Leela Palace Bengaluru",
      gear: "Sony FX3 • 85mm f/1.4 GM",
      year: "2026",
      span: "span-7",
      img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
      story: "A sacred dawn muhurtham adorned with jasmine garlands, royal Kanchipuram silk, and eternal vows under temple architecture."
    },
    {
      id: "02",
      title: "Sacred Fire & Floral Vows",
      category: "weddings",
      catName: "Vedic Rituals",
      location: "Bangalore Palace Grand Grounds",
      gear: "Dual Sony FX3 Rig",
      year: "2026",
      span: "span-5",
      img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      story: "The sacred saptapadi around agni, preserved in 10-bit 4:2:2 cinema color with pure orchestral mantras."
    },
    {
      id: "03",
      title: "Candid Petal Shower Celebration",
      category: "candid",
      catName: "Candid Emotion",
      location: "The Tamarind Tree, Bangalore",
      gear: "Sony A7IV • 35mm f/1.4 GM",
      year: "2026",
      span: "span-4",
      img: "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?auto=format&fit=crop&w=1200&q=85",
      story: "Unscripted, ecstatic laughter as hundreds of rose petals rain down during the bridal procession."
    },
    {
      id: "04",
      title: "Mist-Kissed Coorg Highlands",
      category: "prewedding",
      catName: "Pre-Wedding Cinema",
      location: "Madikeri, Coorg",
      gear: "DJI Mavic 3 Cine • 4K HDR",
      year: "2026",
      span: "span-8",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      story: "Walking hand-in-hand through emerald coffee estates and sunrise clouds, composing their personal cinematic prologue."
    },
    {
      id: "05",
      title: "Golden Hour Motherhood Fine Art",
      category: "maternity",
      catName: "Maternity Fine Art",
      location: "Nandi Hills Foothills",
      gear: "Sony A7IV • 50mm f/1.2 GM",
      year: "2026",
      span: "span-6",
      img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=85",
      story: "A serene celebration of motherhood basking in warm amber sunlight, welcoming new life with tender warmth and grace."
    },
    {
      id: "06",
      title: "Starlight Ballroom Sangeet Fiesta",
      category: "candid",
      catName: "Sangeet & Reception",
      location: "Temple Tree Leisure, Bangalore",
      gear: "Sony FX3 • 24-70mm GM II",
      year: "2026",
      span: "span-6",
      img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      story: "High-voltage dhol beats, cold-pyro sparklers, and electric choreography captured in sweeping cinematic motion."
    }
  ];

  // 7. Render Exhibition (DEFAULT TO GRID VIEW)
  const indexListView = document.getElementById('indexListView');
  const editorialGridView = document.getElementById('editorialGridView');
  const floatingPreview = document.getElementById('floatingPreviewCard');
  const floatingPreviewImg = document.getElementById('floatingPreviewImg');
  let currentCategory = 'all';

  function renderExhibition() {
    const filtered = currentCategory === 'all'
      ? projects
      : projects.filter(p => p.category === currentCategory);

    // 1. Grid View (Primary visual presentation)
    if (editorialGridView) {
      editorialGridView.innerHTML = filtered.map(p => `
        <div class="grid-card ${p.span}" data-id="${p.id}">
          <div class="grid-card-media">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
          </div>
          <div class="grid-card-info">
            <div class="grid-card-top">
              <span class="grid-card-tag">${p.catName}</span>
              <span class="grid-card-gear">${p.gear}</span>
            </div>
            <h4 class="grid-card-title">${p.title}</h4>
            <div class="grid-card-loc"><i class="fa-solid fa-location-dot" style="color: var(--accent-orange); margin-right: 5px;"></i>${p.location}</div>
          </div>
        </div>
      `).join('');

      editorialGridView.querySelectorAll('.grid-card').forEach(card => {
        card.addEventListener('click', () => {
          openLightbox(card.getAttribute('data-id'));
        });
      });
    }

    // 2. Index List View
    if (indexListView) {
      indexListView.innerHTML = filtered.map(p => `
        <div class="index-row" data-id="${p.id}" data-img="${p.img}">
          <span class="index-num">${p.id}</span>
          <span class="index-title">${p.title}</span>
          <span class="index-category">${p.catName}</span>
          <span class="index-location"><i class="fa-solid fa-location-dot" style="color: var(--accent-orange); font-size: 0.75rem;"></i> ${p.location}</span>
          <span class="index-arrow"><i class="fa-solid fa-arrow-right"></i></span>
        </div>
      `).join('');

      const rows = indexListView.querySelectorAll('.index-row');
      rows.forEach(row => {
        row.addEventListener('mouseenter', () => {
          if (floatingPreview && floatingPreviewImg && window.innerWidth > 768) {
            floatingPreviewImg.src = row.getAttribute('data-img');
            floatingPreview.classList.add('visible');
          }
        });

        row.addEventListener('mouseleave', () => {
          if (floatingPreview) floatingPreview.classList.remove('visible');
        });

        row.addEventListener('click', () => {
          openLightbox(row.getAttribute('data-id'));
        });
      });
    }
  }

  // Floating preview follower
  let prevX = 0, prevY = 0;
  document.addEventListener('mousemove', (e) => {
    if (floatingPreview && floatingPreview.classList.contains('visible')) {
      prevX += (e.clientX + 24 - prevX) * 0.2;
      prevY += (e.clientY - 180 - prevY) * 0.2;
      floatingPreview.style.left = `${prevX}px`;
      floatingPreview.style.top = `${prevY}px`;
    }
  });

  renderExhibition();


  // Curated Works Responsive Presentation:
  // Mobile interface (<= 768px): strictly Grid View (in 2 columns)
  // Laptop / Desktop interface (> 768px): strictly Index List (with interactive floating hover preview)
  function applyResponsiveExhibitionView() {
    if (window.innerWidth <= 768) {
      if (editorialGridView) editorialGridView.style.display = 'grid';
      if (indexListView) indexListView.style.display = 'none';
      if (floatingPreview) floatingPreview.classList.remove('visible');
    } else {
      if (editorialGridView) editorialGridView.style.display = 'none';
      if (indexListView) indexListView.style.display = 'flex';
    }
  }

  // Initial setup on load & responsive resize listener
  applyResponsiveExhibitionView();
  window.addEventListener('resize', applyResponsiveExhibitionView);

  // 8. Modern Lightbox Modal
  const modernLightbox = document.getElementById('modernLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLoc = document.getElementById('lightboxLoc');
  const lightboxGear = document.getElementById('lightboxGear');
  const lightboxStory = document.getElementById('lightboxStory');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxWaBtn = document.getElementById('lightboxWaBtn');

  function openLightbox(id) {
    const item = projects.find(p => p.id === id);
    if (!item || !modernLightbox) return;

    if (lightboxImg) lightboxImg.src = item.img;
    if (lightboxTag) lightboxTag.textContent = `${item.catName} • ${item.year}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxLoc) lightboxLoc.innerHTML = `<i class="fa-solid fa-location-dot" style="color: var(--accent-orange); margin-right: 6px;"></i>${item.location}`;
    if (lightboxGear) lightboxGear.innerHTML = `<i class="fa-solid fa-camera" style="color: var(--accent-orange); margin-right: 6px;"></i>Production Gear: ${item.gear}`;
    if (lightboxStory) lightboxStory.textContent = item.story;

    if (lightboxWaBtn) {
      const waText = encodeURIComponent(`Hello Click Madi! I was exploring your editorial portfolio and loved "${item.title}" (${item.location}). I would like to inquire about similar visual production for my event!`);
      lightboxWaBtn.href = `https://wa.me/917760528405?text=${waText}`;
    }

    modernLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (modernLightbox) {
      modernLightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (modernLightbox) {
    modernLightbox.addEventListener('click', (e) => {
      if (e.target === modernLightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Film frame cards click for lightbox
  document.querySelectorAll('.film-frame-card').forEach((card, idx) => {
    card.addEventListener('click', () => {
      const pId = String((idx % projects.length) + 1).padStart(2, '0');
      openLightbox(pId);
    });
  });

  // 9. Cinema Reel Modal
  const cinemaLetterbox = document.getElementById('cinemaLetterbox');
  const btnHeroReel = document.getElementById('btnHeroReel');
  const cinemaVideoModal = document.getElementById('cinemaVideoModal');
  const cinemaIframe = document.getElementById('cinemaIframe');
  const cinemaModalClose = document.getElementById('cinemaModalClose');

  function openCinemaVideo() {
    if (!cinemaVideoModal || !cinemaIframe) return;
    cinemaIframe.src = "https://www.youtube-nocookie.com/embed/S49iR83gH3s?autoplay=1";
    cinemaVideoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (cinemaLetterbox) cinemaLetterbox.addEventListener('click', openCinemaVideo);
  if (btnHeroReel) btnHeroReel.addEventListener('click', openCinemaVideo);

  if (cinemaModalClose && cinemaVideoModal && cinemaIframe) {
    cinemaModalClose.addEventListener('click', () => {
      cinemaVideoModal.classList.remove('active');
      cinemaIframe.src = "";
      document.body.style.overflow = '';
    });

    cinemaVideoModal.addEventListener('click', (e) => {
      if (e.target === cinemaVideoModal) {
        cinemaVideoModal.classList.remove('active');
        cinemaIframe.src = "";
        document.body.style.overflow = '';
      }
    });
  }


  // 11. Modern Inquiry Form Submission
  const modernInquiryForm = document.getElementById('modernInquiryForm');
  if (modernInquiryForm) {
    modernInquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value || '';
      const contact = document.getElementById('clientContact')?.value || '';
      const date = document.getElementById('clientDate')?.value || '';
      const venue = document.getElementById('clientVenue')?.value || '';
      const notes = document.getElementById('clientNotes')?.value || '';

      const queryMsg = `✨ *Inquiry for Click Madi Studio* ✨\n\n• Name: ${name}\n• Phone: ${contact}\n• Date: ${date}\n• Venue: ${venue}\n• Notes: ${notes}\n\nLooking forward to checking availability!`;

      window.open(`https://wa.me/917760528405?text=${encodeURIComponent(queryMsg)}`, '_blank');
    });
  }

});
