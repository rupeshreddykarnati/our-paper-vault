(function () {
  'use strict';

  /* ---------------------------------------------------
     0. CONSTANTS & SHARED SVG HELPERS
     --------------------------------------------------- */
  const VAULT_PASSPHRASE = 'clover30092026';
  const PROMISES_STORAGE_KEY = 'our_paper_vault_promises_v1';

  const PROPOSAL_DATE = new Date(2026, 8, 30, 12, 45, 0); // 30 September 2026, ~12:45 PM
  const COUPLE_DATE = new Date(2026, 11, 19, 18, 2, 0);   // 19 December 2026, 6:02 PM

  // Default song placed in the same folder as index.html.
  // Drop your audio file here and name it "default-song.mp3"
  // (or update DEFAULT_MUSIC_FILE below to match your filename).
  const DEFAULT_MUSIC_FILE = 'default-song.mp3';
  const DEFAULT_MUSIC_TITLE = 'Our Song';

  const cloverSVG = `<svg viewBox="0 0 40 40" width="100%" height="100%" fill="currentColor"><path d="M20 19 C20 11, 11 7, 11 14 C11 18, 16 19, 20 19 Z"/><path d="M20 19 C28 19, 32 10, 25 10 C21 10, 20 15, 20 19 Z"/><path d="M20 20 C20 28, 29 32, 29 25 C29 21, 24 20, 20 20 Z"/><path d="M20 20 C12 20, 8 29, 15 29 C19 29, 20 24, 20 20 Z"/><path d="M20 21 C20 27, 18 32, 16 35" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const heartSVG = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 4.5 6.8 4.5c2.1 0 3.7 1.2 5.2 3 1.5-1.8 3.1-3 5.2-3 4.3 0 6.3 4 4.3 8-2.5 4.15-9.5 8.5-9.5 8.5z"/></svg>`;

  function buildBurgundyWaxSVG(uid) {
    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id="miniWaxGrad-${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#a63242"/>
            <stop offset="52%" stop-color="#7c202d"/>
            <stop offset="100%" stop-color="#4e111a"/>
          </radialGradient>
          <radialGradient id="miniWaxInner-${uid}" cx="55%" cy="55%" r="60%">
            <stop offset="0%" stop-color="#691924"/>
            <stop offset="100%" stop-color="#8b2635"/>
          </radialGradient>
        </defs>
        <path d="M50 4 C62 3, 73 7, 81 16 C89 24, 96 35, 95 49 C96 63, 90 76, 80 84 C70 93, 57 96, 44 95 C31 94, 19 88, 12 77 C4 65, 4 50, 7 37 C11 23, 21 12, 34 7 C40 5, 45 4, 50 4 Z" fill="url(#miniWaxGrad-${uid})"/>
        <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255, 215, 200, 0.22)" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="32" fill="url(#miniWaxInner-${uid})" stroke="#481018" stroke-width="1.2"/>
        <g transform="translate(50 49)" fill="rgba(246, 239, 226, 0.88)" stroke="rgba(60, 12, 18, 0.65)" stroke-width="1">
          <path d="M0 -1 C-8 -11, -18 -2, -8 4 C-4 6, -1 2, 0 -1 Z" transform="rotate(-15)"/>
          <path d="M0 -1 C8 -11, 18 -2, 8 4 C4 6, 1 2, 0 -1 Z" transform="rotate(15)"/>
          <path d="M0 1 C-8 11, -18 2, -8 -4 C-4 -6, -1 -2, 0 1 Z" transform="rotate(-15)"/>
          <path d="M0 1 C8 11, 18 2, 8 -4 C4 -6, 1 -2, 0 1 Z" transform="rotate(15)"/>
          <path d="M0 4 C0 12, -2 17, -5 21" fill="none" stroke="rgba(246, 239, 226, 0.88)" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function buildGoldCloverSealSVG(uid) {
    return `
      <svg class="gold-clover-seal" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <radialGradient id="goldWaxGrad-${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ebd5a0"/>
            <stop offset="52%" stop-color="#c39c57"/>
            <stop offset="100%" stop-color="#87662d"/>
          </radialGradient>
          <radialGradient id="goldWaxInner-${uid}" cx="55%" cy="55%" r="60%">
            <stop offset="0%" stop-color="#9e7a3b"/>
            <stop offset="100%" stop-color="#cfa963"/>
          </radialGradient>
        </defs>
        <path d="M50 5 C62 4, 73 8, 81 17 C89 25, 95 36, 94 49 C95 62, 89 75, 79 83 C69 91, 57 95, 44 94 C31 93, 20 87, 13 76 C5 65, 5 50, 8 37 C12 24, 22 13, 34 8 C40 6, 45 5, 50 5 Z" fill="url(#goldWaxGrad-${uid})"/>
        <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255, 248, 220, 0.5)" stroke-width="1.4"/>
        <circle cx="50" cy="50" r="31" fill="url(#goldWaxInner-${uid})" stroke="#745624" stroke-width="1.2"/>
        <g transform="translate(50 49)" fill="#5c3f14" fill-opacity="0.88">
          <path d="M0 -1 C-8 -11, -18 -2, -8 4 C-4 6, -1 2, 0 -1 Z" transform="rotate(-15)"/>
          <path d="M0 -1 C8 -11, 18 -2, 8 4 C4 6, 1 2, 0 -1 Z" transform="rotate(15)"/>
          <path d="M0 1 C-8 11, -18 2, -8 -4 C-4 -6, -1 -2, 0 1 Z" transform="rotate(-15)"/>
          <path d="M0 1 C8 11, 18 2, 8 -4 C4 -6, 1 -2, 0 1 Z" transform="rotate(15)"/>
          <path d="M0 4 C0 12, -2 17, -5 21" fill="none" stroke="#5c3f14" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  /* ---------------------------------------------------
     1. FLOATING CLOVERS & HEARTS GENERATOR
     --------------------------------------------------- */
  const floatingLayer = document.getElementById('floatingLayer');

  function populateFloatingElements() {
    const count = 18;
    const colors = ['#b5945b', '#d4bc8b', '#8b2635', '#a94452'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'float-item';
      const isClover = i % 2 === 0;
      const size = 14 + Math.random() * 14;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Math.random() * 100}%`;
      el.style.color = colors[i % colors.length];
      el.style.setProperty('--target-opacity', (0.14 + Math.random() * 0.14).toFixed(2));
      el.style.setProperty('--sway', `${(Math.random() * 50 - 25).toFixed(0)}px`);
      el.style.animationDuration = `${16 + Math.random() * 14}s`;
      el.style.animationDelay = `${-Math.random() * 24}s`;
      el.innerHTML = isClover ? cloverSVG : heartSVG;
      floatingLayer.appendChild(el);
    }
  }
  populateFloatingElements();

  /* ---------------------------------------------------
     2. SCREEN REFERENCES
     --------------------------------------------------- */
  const passwordScreen = document.getElementById('passwordScreen');
  const openingScreen = document.getElementById('openingScreen');
  const mainLetterPage = document.getElementById('mainLetterPage');

  const passwordForm = document.getElementById('passwordForm');
  const passwordInput = document.getElementById('passwordInput');
  const togglePwBtn = document.getElementById('togglePwBtn');
  const eyeOpenIcon = document.getElementById('eyeOpenIcon');
  const eyeClosedIcon = document.getElementById('eyeClosedIcon');
  const callingCard = document.getElementById('callingCard');
  const gateError = document.getElementById('gateError');

  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const openHintBtn = document.getElementById('openHintBtn');
  const resealBtn = document.getElementById('resealBtn');
  const lockVaultBtn = document.getElementById('lockVaultBtn');

  /* ---------------------------------------------------
     3. SINGLE PASSPHRASE GATE (UNLOCK -> ENVELOPE)
     --------------------------------------------------- */
  const poeticErrors = [
    "Not quite, my Clover. Think of your nickname and the day I proposed.",
    "Almost there — try your nickname followed by the date as DDMMYYYY.",
    "The vault stays sealed a moment longer. Whisper our secret again."
  ];
  let errorIndex = 0;

  togglePwBtn.addEventListener('click', () => {
    const showing = passwordInput.type === 'text';
    passwordInput.type = showing ? 'password' : 'text';
    eyeOpenIcon.style.display = showing ? 'block' : 'none';
    eyeClosedIcon.style.display = showing ? 'none' : 'block';
    togglePwBtn.setAttribute('aria-label', showing ? 'Show passphrase' : 'Hide passphrase');
    passwordInput.focus();
  });

  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = passwordInput.value.trim().toLowerCase();

    if (value === VAULT_PASSPHRASE) {
      gateError.classList.remove('visible');
      passwordScreen.classList.remove('active');
      envelopeWrapper.classList.remove('opening', 'seal-broken', 'flap-open', 'card-rise');
      isOpening = false;

      // Transition smoothly to the 3D vintage envelope screen
      openingScreen.classList.add('active');
      if (!isPlaying && !userManuallyPaused && typeof startPlaybackWithFade === 'function') {
        startPlaybackWithFade(4200);
      }
      setTimeout(() => {
        waxSealBtn.focus();
      }, 600);
    } else {
      gateError.textContent = poeticErrors[errorIndex % poeticErrors.length];
      errorIndex++;
      gateError.classList.add('visible');

      callingCard.classList.remove('shake');
      void callingCard.offsetWidth; // restart shake animation
      callingCard.classList.add('shake');
      passwordInput.select();
    }
  });

  /* ---------------------------------------------------
     4. 3D ENVELOPE OPENING SEQUENCE (ENVELOPE -> VAULT)
     --------------------------------------------------- */
  let isOpening = false;

  function triggerEnvelopeOpen() {
    if (isOpening) return;
    isOpening = true;

    envelopeWrapper.classList.add('opening', 'seal-broken');

    // Step 1: Flip open top flap
    setTimeout(() => {
      envelopeWrapper.classList.add('flap-open');
    }, 380);

    // Step 2: Rise cream letter card
    setTimeout(() => {
      envelopeWrapper.classList.add('card-rise');
    }, 1050);

    // Step 3: Reveal Main Experience with slim ribbon tab bar
    setTimeout(() => {
      openingScreen.classList.remove('active');
      mainLetterPage.classList.add('visible');
      activateTab('letter', false);
      window.scrollTo({ top: 0, behavior: 'instant' });

      requestAnimationFrame(() => {
        mainLetterPage.classList.add('fade-in');
        revealPanelItems(document.getElementById('panel-letter'));
      });
    }, 2250);
  }

  waxSealBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerEnvelopeOpen();
  });
  envelopeWrapper.addEventListener('click', triggerEnvelopeOpen);
  envelopeWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerEnvelopeOpen();
    }
  });
  openHintBtn.addEventListener('click', triggerEnvelopeOpen);

  /* Re-seal Envelope -> back to Screen 2 */
  resealBtn.addEventListener('click', () => {
    mainLetterPage.classList.remove('fade-in');
    setTimeout(() => {
      mainLetterPage.classList.remove('visible');
      envelopeWrapper.classList.remove('opening', 'seal-broken', 'flap-open', 'card-rise');
      isOpening = false;
      openingScreen.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 620);
  });

  /* Lock Vault -> back to Screen 1 */
  lockVaultBtn.addEventListener('click', () => {
    mainLetterPage.classList.remove('fade-in');
    setTimeout(() => {
      mainLetterPage.classList.remove('visible');
      passwordInput.value = '';
      passwordInput.type = 'password';
      eyeOpenIcon.style.display = 'block';
      eyeClosedIcon.style.display = 'none';
      gateError.classList.remove('visible');
      envelopeWrapper.classList.remove('opening', 'seal-broken', 'flap-open', 'card-rise');
      isOpening = false;
      passwordScreen.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => passwordInput.focus(), 500);
    }, 620);
  });

  /* ---------------------------------------------------
     5. SLIM RIBBON TAB BAR & STAGGERED REVEAL
     --------------------------------------------------- */
  const tabButtons = Array.from(document.querySelectorAll('.ribbon-tab'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));

  function revealPanelItems(panel) {
    if (!panel) return;
    const items = panel.querySelectorAll('.reveal-item');
    items.forEach((el) => el.classList.remove('is-visible'));

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
      );

      items.forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min(idx * 65, 360)}ms`;
        observer.observe(el);
      });
    } else {
      items.forEach((el) => el.classList.add('is-visible'));
    }
  }

  function activateTab(tabKey, scrollToTop = true) {
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === tabKey;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected && scrollToTop) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    tabPanels.forEach((panel) => {
      const isTarget = panel.id === `panel-${tabKey}`;
      panel.hidden = !isTarget;
      if (isTarget) {
        // Trigger fresh entrance animation
        panel.style.animation = 'none';
        void panel.offsetWidth;
        panel.style.animation = '';
        revealPanelItems(panel);
      }
    });

    if (scrollToTop && window.scrollY > 140) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab, true);
    });

    btn.addEventListener('keydown', (e) => {
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabButtons.length - 1;
      else return;

      e.preventDefault();
      const targetBtn = tabButtons[nextIdx];
      targetBtn.focus();
      activateTab(targetBtn.dataset.tab, true);
    });
  });

  /* ---------------------------------------------------
     6. OPEN WHEN… MINIATURE ENVELOPES & MODAL
     --------------------------------------------------- */
  const openWhenNotes = [
    {
      id: 'miss-me',
      label: 'Open when you miss me',
      cardPreview: 'Always close',
      kicker: 'Sealed Note I',
      paragraphs: [
        "If you're opening this because the distance or the day feels a little too quiet, take a slow breath and read this gently. Even when we aren't talking right this second, you're never far from my thoughts. I'm really glad it's you, and I can't wait for our next long conversation.",
        "Until then, keep this little note close — I'm right here, choosing you all the same."
      ],
      signoff: 'With all my love,'
    },
    {
      id: 'long-day',
      label: "Open when you've had a long day",
      cardPreview: 'Rest softly',
      kicker: 'Sealed Note II',
      paragraphs: [
        "You don't have to carry all of today into tonight. Put down the busyness for a few quiet minutes, breathe out, and let yourself rest. Some days are heavier than others, and you're allowed to simply be tired without having to fix everything at once.",
        "Whenever you're ready, tell me all about it — or don't say much at all. Either way, I'm happy to just be here with you."
      ],
      signoff: 'Always yours,'
    },
    {
      id: 'need-smile',
      label: 'Open when you need to smile',
      cardPreview: 'For my Clover',
      kicker: 'Sealed Note III',
      paragraphs: [
        "Consider this your official reminder that somewhere right now, I'm smiling just thinking about you. You became one of the sweetest parts of my days — and that happened long before I knew how to put it into a letter like this.",
        "So here's to more laughter, more silliness on ordinary days, and keeping this little us just as warm as it feels today."
      ],
      signoff: 'Sending you the biggest smile,'
    },
    {
      id: 'silly-argument',
      label: 'Open when we have a silly argument',
      cardPreview: 'Same side',
      kicker: 'Sealed Note IV',
      paragraphs: [
        "First, take a breath with me. I knew from the beginning there might be silly arguments along the way — and I still wanted every page with you anyway. Whatever made us stumble today matters far less to me than staying kind, listening closely, and finding our way back to each other.",
        "Let's slow down, talk it out gently, and remember we're on the same side."
      ],
      signoff: 'Still glad it’s you,'
    },
    {
      id: 'why-i-chose-you',
      label: 'Open when you want to know why I chose you',
      cardPreview: 'Two dates kept',
      kicker: 'Sealed Note V',
      paragraphs: [
        "I didn't choose you for a single loud moment. I chose you for how quietly and completely you became one of the sweetest parts of my days. I still keep 30 September 2026 close — the day I gathered the courage to propose to you — and 19 December 2026, the day we officially became a couple.",
        "You gave me a love letter written in the old-fashioned way, with your own hands and your own words, and it made me want to keep taking care of what we have. If you ever forget why, come back here: I'm really glad it's you."
      ],
      signoff: 'With all my love,'
    }
  ];

  const openWhenGrid = document.getElementById('openWhenGrid');
  const noteModalBackdrop = document.getElementById('noteModalBackdrop');
  const noteModalKicker = document.getElementById('noteModalKicker');
  const noteModalTitle = document.getElementById('noteModalTitle');
  const noteModalBody = document.getElementById('noteModalBody');
  const noteModalClose = document.getElementById('noteModalClose');
  const noteResealBtn = document.getElementById('noteResealBtn');
  const noteKeepOpenBtn = document.getElementById('noteKeepOpenBtn');

  let activeNoteId = null;
  const openedNoteIds = new Set();
  const miniEnvelopeEls = new Map();

  function renderOpenWhenEnvelopes() {
    openWhenGrid.innerHTML = '';

    openWhenNotes.forEach((note, index) => {
      const slot = document.createElement('div');
      slot.className = 'mini-env-slot reveal-item';

      const stage = document.createElement('div');
      stage.className = 'mini-env-stage';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-envelope';
      btn.setAttribute('aria-label', note.label);
      btn.innerHTML = `
        <div class="mini-env-back"></div>
        <div class="mini-env-card"><span>${note.cardPreview}</span></div>
        <div class="mini-env-left"></div>
        <div class="mini-env-right"></div>
        <div class="mini-env-bottom"></div>
        <svg class="mini-env-trim" viewBox="0 0 280 189" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 189 L140 83 L280 189" fill="none" stroke="rgba(181, 148, 91, 0.5)" stroke-width="1.2"/>
        </svg>
        <div class="mini-env-flap">
          <div class="mini-flap-outer"></div>
          <div class="mini-flap-inner"></div>
        </div>
        <div class="mini-wax-seal">${buildBurgundyWaxSVG(index)}</div>
      `;

      const label = document.createElement('p');
      label.className = 'mini-env-label';
      label.textContent = note.label;

      const status = document.createElement('span');
      status.className = 'mini-env-status';
      status.textContent = 'Break wax seal to read';

      btn.addEventListener('click', () => handleMiniEnvelopeClick(note, btn, status));

      stage.appendChild(btn);
      slot.appendChild(stage);
      slot.appendChild(label);
      slot.appendChild(status);
      openWhenGrid.appendChild(slot);

      miniEnvelopeEls.set(note.id, { btn, status });
    });
  }

  function handleMiniEnvelopeClick(note, btn, status) {
    if (openedNoteIds.has(note.id)) {
      openNoteModal(note);
      return;
    }

    if (btn.dataset.animating === 'true') return;
    btn.dataset.animating = 'true';

    // Smooth wax-seal break -> 3D flap flip -> card peeks up -> modal unfolds
    btn.classList.add('seal-broken');
    setTimeout(() => {
      btn.classList.add('flap-open');
    }, 240);
    setTimeout(() => {
      btn.classList.add('card-rise');
    }, 560);
    setTimeout(() => {
      openedNoteIds.add(note.id);
      status.textContent = 'Opened — tap to re-read';
      btn.dataset.animating = 'false';
      openNoteModal(note);
    }, 980);
  }

  function openNoteModal(note) {
    activeNoteId = note.id;
    noteModalKicker.textContent = note.kicker;
    noteModalTitle.textContent = note.label;

    const bodyHTML = [
      `<p class="note-salutation">My dearest Clover,</p>`,
      ...note.paragraphs.map((p) => `<p>${p}</p>`),
      `<p class="note-signoff">${note.signoff}<span class="note-sig-name">Your favourite person</span></p>`
    ].join('');

    noteModalBody.innerHTML = bodyHTML;
    noteModalBackdrop.classList.add('open');
    noteModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    noteModalClose.focus();
  }

  function closeNoteModal() {
    noteModalBackdrop.classList.remove('open');
    noteModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  noteModalClose.addEventListener('click', closeNoteModal);
  noteKeepOpenBtn.addEventListener('click', closeNoteModal);

  noteResealBtn.addEventListener('click', () => {
    const idToReseal = activeNoteId;
    closeNoteModal();
    if (idToReseal && miniEnvelopeEls.has(idToReseal)) {
      const { btn, status } = miniEnvelopeEls.get(idToReseal);
      openedNoteIds.delete(idToReseal);
      btn.classList.remove('card-rise', 'flap-open', 'seal-broken');
      status.textContent = 'Break wax seal to read';
    }
  });

  noteModalBackdrop.addEventListener('click', (e) => {
    if (e.target === noteModalBackdrop) {
      closeNoteModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && noteModalBackdrop.classList.contains('open')) {
      closeNoteModal();
    }
  });

  renderOpenWhenEnvelopes();

  /* ---------------------------------------------------
     7. LITTLE PROMISES (GOLD CLOVER SEAL + LOCALSTORAGE)
     --------------------------------------------------- */
  const promises = [
    {
      id: 'laughter',
      title: 'More laughter',
      desc: 'Finding light and silliness even on ordinary days.'
    },
    {
      id: 'conversations',
      title: 'More long conversations',
      desc: 'Always making time to listen, share, and stay close.'
    },
    {
      id: 'traditions',
      title: 'More little traditions',
      desc: 'Creating quiet rituals that become ours over time.'
    },
    {
      id: 'memories',
      title: 'More memories that belong only to us',
      desc: 'Collecting moments we will want to keep safe and return to.'
    },
    {
      id: 'making-room',
      title: 'Always making room for each other',
      desc: 'Through busy days, silly arguments, and calm moments alike.'
    }
  ];

  const promiseChecklist = document.getElementById('promiseChecklist');
  const promiseCount = document.getElementById('promiseCount');
  const clearPromisesBtn = document.getElementById('clearPromisesBtn');

  function loadStampedPromises() {
    try {
      const raw = localStorage.getItem(PROMISES_STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveStampedPromises(set) {
    try {
      localStorage.setItem(PROMISES_STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }

  let stampedPromises = loadStampedPromises();

  function updatePromiseCount() {
    const validCount = promises.filter((p) => stampedPromises.has(p.id)).length;
    promiseCount.textContent = `${validCount} of ${promises.length} sealed`;
  }

  function renderPromises() {
    promiseChecklist.innerHTML = '';

    promises.forEach((promise, idx) => {
      const isStamped = stampedPromises.has(promise.id);
      const li = document.createElement('li');
      li.className = `promise-row${isStamped ? ' stamped' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'promise-btn';
      btn.setAttribute('aria-pressed', String(isStamped));
      btn.innerHTML = `
        <span class="promise-seal-slot" aria-hidden="true">
          <span class="promise-seal-placeholder">${cloverSVG}</span>
          ${buildGoldCloverSealSVG(idx)}
        </span>
        <span class="promise-text-wrap">
          <span class="promise-item-title">${promise.title}</span>
          <span class="promise-item-desc">${promise.desc}</span>
        </span>
        <span class="promise-stamp-tag">Sealed</span>
      `;

      btn.addEventListener('click', () => {
        const currentlyStamped = stampedPromises.has(promise.id);
        if (currentlyStamped) {
          stampedPromises.delete(promise.id);
          li.classList.remove('stamped', 'just-stamped');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          stampedPromises.add(promise.id);
          li.classList.remove('just-stamped');
          void li.offsetWidth; // trigger seal press animation
          li.classList.add('stamped', 'just-stamped');
          btn.setAttribute('aria-pressed', 'true');
        }
        saveStampedPromises(stampedPromises);
        updatePromiseCount();
      });

      li.appendChild(btn);
      promiseChecklist.appendChild(li);
    });

    updatePromiseCount();
  }

  clearPromisesBtn.addEventListener('click', () => {
    stampedPromises = new Set();
    saveStampedPromises(stampedPromises);
    renderPromises();
  });

  renderPromises();

  /* ---------------------------------------------------
     8. OUR TIME (LIVE POCKET-WATCH COUNTERS)
     --------------------------------------------------- */
  const proposalEls = {
    days: document.getElementById('proposalDays'),
    hours: document.getElementById('proposalHours'),
    minutes: document.getElementById('proposalMinutes'),
    seconds: document.getElementById('proposalSeconds'),
    mode: document.getElementById('proposalModeLabel'),
    hand: document.getElementById('proposalSecondHand')
  };

  const coupleEls = {
    days: document.getElementById('coupleDays'),
    hours: document.getElementById('coupleHours'),
    minutes: document.getElementById('coupleMinutes'),
    seconds: document.getElementById('coupleSeconds'),
    mode: document.getElementById('coupleModeLabel'),
    hand: document.getElementById('coupleSecondHand')
  };

  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  function updateCounter(targetDate, els, now) {
    const rawDiff = now.getTime() - targetDate.getTime();
    const isFuture = rawDiff < 0;
    const absSeconds = Math.floor(Math.abs(rawDiff) / 1000);

    const days = Math.floor(absSeconds / 86400);
    const hours = Math.floor((absSeconds % 86400) / 3600);
    const minutes = Math.floor((absSeconds % 3600) / 60);
    const seconds = absSeconds % 60;

    els.days.textContent = days.toLocaleString('en-US');
    els.hours.textContent = pad2(hours);
    els.minutes.textContent = pad2(minutes);
    els.seconds.textContent = pad2(seconds);
    els.mode.textContent = isFuture ? 'Counting down until' : 'Elapsed since this day';

    // Rotate subtle pocket-watch second hand cleanly
    const deg = seconds * 6;
    els.hand.style.transform = `rotate(${deg}deg)`;
  }

  function tickCounters() {
    const now = new Date();
    updateCounter(PROPOSAL_DATE, proposalEls, now);
    updateCounter(COUPLE_DATE, coupleEls, now);
  }

  tickCounters();
  setInterval(tickCounters, 1000);

  /* ---------------------------------------------------
     9. ANTIQUE PHONOGRAPH PLAYER
        - Default source: DEFAULT_MUSIC_FILE in this folder
        - Auto-plays on open (or on first tap if browser blocks autoplay)
        - Smooth gentle fade-in (never starts suddenly loud)
        - Graceful fallback to Web Audio API music-box if file is missing
     --------------------------------------------------- */
  const phonographWidget = document.getElementById('phonographWidget');
  const phonoVolumeHint = document.getElementById('phonoVolumeHint');
  const phonoVolumeHintText = document.getElementById('phonoVolumeHintText');
  const phonoHintClose = document.getElementById('phonoHintClose');
  const phonoTurntableBtn = document.getElementById('phonoTurntableBtn');
  const phonoCollapseBtn = document.getElementById('phonoCollapseBtn');
  const phonoCollapseIcon = document.getElementById('phonoCollapseIcon');
  const phonoExpandIcon = document.getElementById('phonoExpandIcon');
  const musicPlayBtn = document.getElementById('musicPlayBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const musicTrackLabel = document.getElementById('musicTrackLabel');
  const musicStatusLabel = document.getElementById('musicStatusLabel');
  const musicVolume = document.getElementById('musicVolume');
  const musicResetBtn = document.getElementById('musicResetBtn');
  const musicFileInput = document.getElementById('musicFileInput');
  const vaultAudio = document.getElementById('vaultAudio');

  let isPlaying = false;
  let awaitingFirstGesture = false;
  let userManuallyPaused = false;
  let volumeHintDismissed = false;
  let hintAutoHideTimer = null;
  let audioSourceMode = 'default'; // 'default' | 'custom' | 'fallback'
  let defaultFileFailed = false;
  let currentObjectUrl = null;
  let audioCtx = null;
  let masterGain = null;
  let mediaSourceNode = null;
  let mediaGainNode = null;
  let chordTimer = null;
  let fadeRafId = null;
  let fadeToken = 0;

  // On iOS Safari, HTMLAudioElement.volume is read-only (always 1.0).
  // Routing through Web Audio GainNode enables real smooth fade-in and volume slider on iPhone/iPad.
  const canUseWebAudioGain =
    (location.protocol === 'http:' || location.protocol === 'https:') &&
    Boolean(window.AudioContext || window.webkitAudioContext);
  const isIOSLike =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const AUTOPLAY_FADE_MS = 4200;
  const MANUAL_FADE_MS = 2200;
  const PAUSE_FADE_MS = 320;

  // Point the audio element at the default folder song initially (start silent for smooth fade-in)
  vaultAudio.src = DEFAULT_MUSIC_FILE;
  vaultAudio.volume = 0;
  musicTrackLabel.textContent = DEFAULT_MUSIC_TITLE;

  function applyMediaVolume(vol) {
    const clamped = Math.max(0, Math.min(1, vol));
    if (mediaGainNode && audioCtx && audioCtx.state === 'running') {
      vaultAudio.volume = 1;
      mediaGainNode.gain.setValueAtTime(clamped, audioCtx.currentTime);
    } else {
      vaultAudio.volume = clamped;
    }
  }

  function ensureMediaGainConnected() {
    if (!canUseWebAudioGain || !isIOSLike || mediaSourceNode) return;
    try {
      ensureAudioContext();
      if (audioCtx && audioCtx.state === 'running') {
        mediaSourceNode = audioCtx.createMediaElementSource(vaultAudio);
        mediaGainNode = audioCtx.createGain();
        mediaGainNode.gain.value = 0;
        mediaSourceNode.connect(mediaGainNode);
        mediaGainNode.connect(audioCtx.destination);
        vaultAudio.volume = 1;
      }
    } catch {
      // Fallback cleanly to standard element volume
      mediaSourceNode = null;
      mediaGainNode = null;
    }
  }

  function showVolumeHint(message, autoHideMs) {
    if (volumeHintDismissed || !phonoVolumeHint) return;
    phonoVolumeHintText.textContent = message;
    phonoVolumeHint.classList.add('visible');
    if (hintAutoHideTimer) {
      clearTimeout(hintAutoHideTimer);
      hintAutoHideTimer = null;
    }
    if (autoHideMs > 0) {
      hintAutoHideTimer = setTimeout(() => {
        phonoVolumeHint.classList.remove('visible');
      }, autoHideMs);
    }
  }

  function hideVolumeHint() {
    if (hintAutoHideTimer) {
      clearTimeout(hintAutoHideTimer);
      hintAutoHideTimer = null;
    }
    if (phonoVolumeHint) {
      phonoVolumeHint.classList.remove('visible');
    }
  }

  if (phonoHintClose) {
    phonoHintClose.addEventListener('click', (e) => {
      e.stopPropagation();
      volumeHintDismissed = true;
      hideVolumeHint();
    });
  }

  function cancelVolumeFade() {
    fadeToken++;
    if (fadeRafId !== null) {
      cancelAnimationFrame(fadeRafId);
      fadeRafId = null;
    }
  }

  function fadeElementVolume(fromVol, toVol, durationMs, onComplete) {
    cancelVolumeFade();
    const myToken = fadeToken;
    const clampedFrom = Math.max(0, Math.min(1, fromVol));
    const clampedTo = Math.max(0, Math.min(1, toVol));
    applyMediaVolume(clampedFrom);

    if (durationMs <= 0 || clampedFrom === clampedTo) {
      applyMediaVolume(clampedTo);
      if (onComplete) onComplete();
      return;
    }

    const startTime = performance.now();
    const isFadeIn = clampedTo > clampedFrom;

    function step(now) {
      if (myToken !== fadeToken) return;
      const t = Math.min(1, (now - startTime) / durationMs);
      // Gentle ease-in curve when fading in, smooth ease-out when fading out
      const eased = isFadeIn ? t * t : 1 - (1 - t) * (1 - t);
      applyMediaVolume(clampedFrom + (clampedTo - clampedFrom) * eased);
      if (t < 1) {
        fadeRafId = requestAnimationFrame(step);
      } else {
        fadeRafId = null;
        if (onComplete) onComplete();
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  vaultAudio.addEventListener('error', () => {
    if (audioSourceMode === 'default') {
      defaultFileFailed = true;
      audioSourceMode = 'fallback';
      musicTrackLabel.textContent = 'Vintage Music Box';
      if (isPlaying) {
        startFallbackMusic(MANUAL_FADE_MS);
      }
      updatePlayerUI();
    } else if (audioSourceMode === 'custom') {
      isPlaying = false;
      updatePlayerUI();
    }
  });

  // Gentle romantic music-box chord progression (fallback if no MP3 file found)
  const chords = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00]  // G
  ];
  let chordIdx = 0;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      return audioCtx.resume();
    }
    return Promise.resolve();
  }

  function playSoftChord() {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    const notes = chords[chordIdx % chords.length];
    chordIdx++;

    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();

      osc.type = i === 0 ? 'sine' : 'triangle';
      const startTime = now + i * 0.28;
      osc.frequency.setValueAtTime(freq, startTime);

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.exponentialRampToValueAtTime(i === 0 ? 0.42 : 0.2, startTime + 0.14);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.4);

      osc.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(startTime);
      osc.stop(startTime + 3.5);
    });
  }

  function startFallbackMusic(fadeMs) {
    ensureAudioContext();
    if (masterGain && audioCtx) {
      const targetGain = Math.max(0.0001, parseFloat(musicVolume.value) * 0.22);
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(targetGain, now + Math.max(0.3, fadeMs / 1000));
    }
    playSoftChord();
    stopFallbackMusic();
    chordTimer = setInterval(playSoftChord, 3400);
  }

  function stopFallbackMusic() {
    if (chordTimer) {
      clearInterval(chordTimer);
      chordTimer = null;
    }
  }

  function updatePlayerUI() {
    playIcon.style.display = isPlaying ? 'none' : 'block';
    pauseIcon.style.display = isPlaying ? 'block' : 'none';
    phonographWidget.classList.toggle('playing', isPlaying);
    if (isPlaying) {
      musicStatusLabel.textContent = 'Needle down · Playing';
    } else if (awaitingFirstGesture) {
      musicStatusLabel.textContent = 'Tap anywhere to play';
    } else {
      musicStatusLabel.textContent = 'Needle up · Paused';
    }
    musicPlayBtn.setAttribute('aria-label', isPlaying ? 'Pause phonograph' : 'Play phonograph');
    musicResetBtn.style.display = audioSourceMode === 'custom' ? 'inline-flex' : 'none';
  }

  function detachGestureUnlock() {
    awaitingFirstGesture = false;
    document.removeEventListener('pointerdown', handleFirstGesture, true);
    document.removeEventListener('touchend', handleFirstGesture, true);
    document.removeEventListener('click', handleFirstGesture, true);
    document.removeEventListener('keydown', handleFirstGesture, true);
  }

  function attachGestureUnlock() {
    if (awaitingFirstGesture || userManuallyPaused || isPlaying) return;
    awaitingFirstGesture = true;
    document.addEventListener('pointerdown', handleFirstGesture, true);
    document.addEventListener('touchend', handleFirstGesture, true);
    document.addEventListener('click', handleFirstGesture, true);
    document.addEventListener('keydown', handleFirstGesture, true);
    showVolumeHint('Tap anywhere to start music · Turn up your device volume for a better experience.', 0);
    updatePlayerUI();
  }

  function handleFirstGesture(e) {
    if (userManuallyPaused || isPlaying) {
      detachGestureUnlock();
      return;
    }
    // Avoid double-toggling when clicking phonograph controls directly
    const target = e.target;
    if (
      target &&
      target.closest &&
      (target.closest('#musicPlayBtn') ||
        target.closest('#phonoTurntableBtn') ||
        target.closest('#phonoCollapseBtn') ||
        target.closest('#phonoHintClose') ||
        target.closest('#musicVolume') ||
        target.closest('#musicFileInput'))
    ) {
      return;
    }
    detachGestureUnlock();
    startPlaybackWithFade(AUTOPLAY_FADE_MS);
  }

  function startPlaybackWithFade(fadeMs) {
    const targetVol = parseFloat(musicVolume.value);

    if (audioSourceMode === 'fallback') {
      startFallbackMusic(fadeMs);
      isPlaying = true;
      detachGestureUnlock();
      showVolumeHint('Turn up your device volume for a better experience.', 11000);
      updatePlayerUI();
      return;
    }

    // Always begin quietly at 0 so volume swells smoothly instead of jumping
    cancelVolumeFade();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    ensureMediaGainConnected();
    applyMediaVolume(0);

    const playPromise = vaultAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        isPlaying = true;
        detachGestureUnlock();
        ensureMediaGainConnected();
        fadeElementVolume(0, targetVol, fadeMs);
        showVolumeHint('Turn up your device volume for a better experience.', 11000);
        updatePlayerUI();
      }).catch((err) => {
        const errName = err && err.name ? err.name : '';
        // Browser blocked autoplay until user gesture — keep default MP3 armed!
        if (errName === 'NotAllowedError' || errName === 'AbortError') {
          isPlaying = false;
          attachGestureUnlock();
          return;
        }
        // Only fall back to music box if the file truly cannot load/play
        if (audioSourceMode === 'default') {
          defaultFileFailed = true;
          audioSourceMode = 'fallback';
          musicTrackLabel.textContent = 'Vintage Music Box';
          startFallbackMusic(fadeMs);
          isPlaying = true;
          detachGestureUnlock();
          showVolumeHint('Turn up your device volume for a better experience.', 11000);
        } else {
          isPlaying = false;
        }
        updatePlayerUI();
      });
    } else {
      isPlaying = true;
      detachGestureUnlock();
      fadeElementVolume(0, targetVol, fadeMs);
      showVolumeHint('Turn up your device volume for a better experience.', 11000);
      updatePlayerUI();
    }
  }

  function pausePlaybackSmoothly() {
    userManuallyPaused = true;
    detachGestureUnlock();
    isPlaying = false;
    updatePlayerUI();

    if (audioSourceMode === 'fallback') {
      if (masterGain && audioCtx) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(masterGain.gain.value, now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + PAUSE_FADE_MS / 1000);
      }
      setTimeout(() => {
        if (!isPlaying) stopFallbackMusic();
      }, PAUSE_FADE_MS + 20);
      return;
    }

    const fromVol = mediaGainNode && audioCtx ? mediaGainNode.gain.value : vaultAudio.volume;
    fadeElementVolume(fromVol, 0, PAUSE_FADE_MS, () => {
      if (!isPlaying) {
        vaultAudio.pause();
      }
    });
  }

  function togglePlayback() {
    if (isPlaying) {
      pausePlaybackSmoothly();
    } else {
      userManuallyPaused = false;
      detachGestureUnlock();
      startPlaybackWithFade(MANUAL_FADE_MS);
    }
  }

  musicPlayBtn.addEventListener('click', togglePlayback);
  phonoTurntableBtn.addEventListener('click', togglePlayback);

  phonoCollapseBtn.addEventListener('click', () => {
    const minimized = phonographWidget.classList.toggle('minimized');
    phonoCollapseIcon.style.display = minimized ? 'none' : 'block';
    phonoExpandIcon.style.display = minimized ? 'block' : 'none';
    phonoCollapseBtn.setAttribute('aria-label', minimized ? 'Expand phonograph' : 'Minimize phonograph');
  });

  musicVolume.addEventListener('input', () => {
    // Let the user override any active fade immediately
    cancelVolumeFade();
    const vol = parseFloat(musicVolume.value);
    applyMediaVolume(vol);
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(vol * 0.22, audioCtx.currentTime, 0.05);
    }
  });

  musicFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    cancelVolumeFade();
    stopFallbackMusic();
    vaultAudio.pause();
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
    }

    currentObjectUrl = URL.createObjectURL(file);
    vaultAudio.src = currentObjectUrl;
    audioSourceMode = 'custom';
    userManuallyPaused = false;

    const cleanName = file.name.replace(/\.[^/.]+$/, '') || 'Custom Record';
    musicTrackLabel.textContent = cleanName;

    startPlaybackWithFade(MANUAL_FADE_MS);
  });

  musicResetBtn.addEventListener('click', () => {
    cancelVolumeFade();
    vaultAudio.pause();
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    musicFileInput.value = '';

    if (defaultFileFailed) {
      audioSourceMode = 'fallback';
      musicTrackLabel.textContent = 'Vintage Music Box';
      if (isPlaying) {
        startFallbackMusic(MANUAL_FADE_MS);
      }
      updatePlayerUI();
      return;
    }

    audioSourceMode = 'default';
    vaultAudio.src = DEFAULT_MUSIC_FILE;
    vaultAudio.volume = 0;
    musicTrackLabel.textContent = DEFAULT_MUSIC_TITLE;

    if (isPlaying) {
      startPlaybackWithFade(MANUAL_FADE_MS);
    } else {
      updatePlayerUI();
    }
  });

  // Attempt to play gently with smooth fade-in right as the website opens
  startPlaybackWithFade(AUTOPLAY_FADE_MS);
})();
