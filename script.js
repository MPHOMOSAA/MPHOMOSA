/* ============================================================
   MAPHAKE AUTOMATION — script.js  v3
   Circuit Canvas · Typewriter · Tilt · Reveal · Counters ·
   Cursor Trail · Page Transitions · Mobile Menu
   ============================================================ */

/* ---- PAGE TRANSITION ---- */
const overlay = document.getElementById('page-transition');

function navigateTo(href) {
  if (!overlay || href === location.pathname || href === location.href) {
    location.href = href; return;
  }
  overlay.classList.add('entering');
  setTimeout(() => { location.href = href; }, 420);
}

// Intercept all internal nav links
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('tel:') ||
        href.startsWith('mailto:') || href.startsWith('#') ||
        href.startsWith('javascript')) return;
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(href);
    });
  });

  // Slide out when page appears
  if (overlay) {
    overlay.classList.add('leaving');
    setTimeout(() => {
      overlay.classList.remove('entering','leaving');
      overlay.style.transform = 'translateY(100%)';
    }, 500);
  }

  // Active nav link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  // Typewriter
  const twEl = document.getElementById('typewriter');
  if (twEl) {
    initTypewriter(twEl, [
      'Websites That Convert.',
      'SEO That Ranks.',
      'Domains Registered.',
      'AI That Never Sleeps.',
      'Growth. Automated.',
    ]);
  }
});

/* ---- SCROLL PROGRESS ---- */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  if (!progressBar) return;
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = Math.min(pct, 100) + '%';
}, { passive: true });

/* ---- NAV SCROLL ---- */
const nav = document.getElementById('main-nav');
function updateNav() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ---- MOBILE MENU ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function closeMobileMenu() {
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

/* ---- LOADER ---- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hidden'), 900);
});

/* ============================================================
   CIRCUIT CANVAS
   ============================================================ */
(function initCircuit() {
  const canvas = document.getElementById('circuit-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, nodes = [], pulses = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildNodes();
  }

  function buildNodes() {
    nodes = [];
    const count = Math.floor(W * H / 20000);
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.6 + 0.5,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        alpha: Math.random() * 0.5 + 0.25,
      });
    }
  }

  const MAX_DIST = 170;

  function spawnPulse(a, b) {
    if (pulses.length > 35 || Math.random() > 0.003) return;
    pulses.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, speed: Math.random() * 0.013 + 0.007 });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > MAX_DIST) continue;
        const alpha = (1 - dist / MAX_DIST) * 0.16;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(201,149,26,${alpha})`;
        ctx.lineWidth = 0.55; ctx.stroke();
        spawnPulse(a, b);
      }
    }

    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,149,26,${n.alpha})`;
      ctx.fill();
    });

    pulses = pulses.filter(p => p.t <= 1);
    pulses.forEach(p => {
      p.t += p.speed;
      const x = p.ax + (p.bx - p.ax) * p.t;
      const y = p.ay + (p.by - p.ay) * p.t;
      const fade = p.t < 0.5 ? p.t * 2 : (1 - p.t) * 2;
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,200,66,${fade * 0.88})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,200,66,${fade * 0.18})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize(); draw();
})();

/* ============================================================
   GOLD CURSOR TRAIL
   ============================================================ */
(function initCursorTrail() {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  let last = 0;
  window.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - last < 40) return;
    last = now;
    const dot = document.createElement('div');
    const size = Math.random() * 4 + 2;
    dot.className = 'cursor-dot';
    dot.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  }, { passive: true });
})();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
(function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.07 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
(function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.n);
      const suffix = el.dataset.suffix || '';
      const dur = 1800, start = performance.now();
      function step(now) {
        const pct = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - pct, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (pct < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
})();

/* ============================================================
   SEO BAR ANIMATION
   ============================================================ */
(function initSEOBars() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const fill = e.target;
      const w = fill.dataset.w;
      if (w) setTimeout(() => fill.style.width = w, 250);
      io.unobserve(fill);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.seo-fill').forEach(el => io.observe(el));
})();

/* ============================================================
   CARD 3D TILT
   ============================================================ */
(function initTilt() {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

/* ============================================================
   TYPEWRITER
   ============================================================ */
function initTypewriter(el, phrases, speed = 62, pause = 2200) {
  let pi = 0, ci = 0, deleting = false;
  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; setTimeout(tick, pause); return; }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? speed / 2 : speed);
  }
  tick();
}

/* ============================================================
   DOMAIN SEARCH HELPER
   ============================================================ */
function domainSearch() {
  const inp = document.getElementById('domain-input');
  const val = (inp ? inp.value.trim() : '').replace(/\s+/g,'-').toLowerCase();
  const msg = val
    ? 'Hi, I want to check if ' + val + ' is available as a domain.'
    : 'Hi, I want to register a domain for my business.';
  window.open('https://wa.me/27664512823?text=' + encodeURIComponent(msg), '_blank');
}

function updateDomainPreview() {
  const inp = document.getElementById('domain-input');
  const preview = document.getElementById('domain-preview');
  if (!inp || !preview) return;
  const val = inp.value.trim().toLowerCase().replace(/\s+/g,'-');
  preview.textContent = val ? `Previewing: ${val}.co.za · ${val}.com · ${val}.store` : '';
}

/* ============================================================
   CONTACT FORM — WhatsApp submit
   ============================================================ */
function handleContact(e) {
  e.preventDefault();
  const name    = document.getElementById('cf-name')?.value.trim();
  const service = document.getElementById('cf-service')?.value;
  const msg     = document.getElementById('cf-message')?.value.trim();
  const text = `Hi, I'm ${name || 'a potential client'} and I'm interested in ${service || 'your services'}. ${msg || ''}`.trim();
  window.open('https://wa.me/27664512823?text=' + encodeURIComponent(text), '_blank');
}

/* ============================================================
   MAPHAKE AI CHATBOT
   ============================================================ */

(function initChatbot() {

  /* ---- CONFIG ---- */
  const API_KEY = 'YOUR_CLAUDE_API_KEY_HERE'; // Replace with your Anthropic API key
  const MODEL   = 'claude-sonnet-4-20250514';
  const MAX_TOKENS = 350;

  const SYSTEM = `You are the AI assistant for Maphake Automation — a Johannesburg-based digital agency run by Mpho Maphake. You help website visitors understand our services and guide them toward booking.

SERVICES & PRICING (quote exact prices):
WEBSITES (once-off, includes SEO + WhatsApp CTA):
- Starter: R4,500 | 1 page | 5 days
- Business: R8,500 | up to 5 pages | 7 days (most popular)
- Premium: R14,500 | up to 8 pages + booking system | 10 days

DOMAINS:
- .co.za from R150/yr | .com from R200/yr | .store from R220/yr | .africa from R250/yr
- Includes DNS setup, professional email, SSL, renewal reminders

AI AUTOMATION ADD-ONS (add to any website):
- Missed Call Text-Back: R1,200 setup + R600/month
- Google Review System: R1,500 setup + R700/month
- Appointment Reminders: R1,800 setup + R800/month
- AI Chat Assistant: R3,500 setup + R1,200/month
- AI Sales Follow-Up: R2,500 setup + R1,000/month
- Win-Back Campaign: R2,000 setup + R900/month
- CRM Setup: R2,500 setup + R1,000/month
- WhatsApp Automation: R2,000 setup + R900/month

AUTOMATION PACKAGES (bundled):
- Spark: R3,500/month + R3,000 setup
- Ignite: R6,500/month + R5,500 setup (most popular)
- Blaze: R10,500/month + R8,000 setup

CONTACT: WhatsApp 066 451 2823 | info@maphakeautomation.co.za | maphakeautomation.co.za
Based in Johannesburg. Part of the Maphake Group, est. 2005.

RULES:
- Be concise and direct. Max 3 sentences per reply unless listing options.
- Never repeat information already covered in this conversation.
- If user asks about something not in scope, say you only know about Maphake's services.
- When user seems satisfied, ready to book, or conversation is naturally ending — give a short warm close, share WhatsApp contact (066 451 2823), and end with CONVERSATION_COMPLETE on a new line. Do NOT say CONVERSATION_COMPLETE in any other situation.
- Do not use markdown headers or bullet symbols — write in plain flowing text.
- Do not be salesy or repetitive. Be helpful and human.`;

  /* ---- STATE ---- */
  let history = [];
  let isTyping = false;
  let isEnded  = false;

  /* ---- BUILD UI ---- */
  const widget = document.createElement('div');
  widget.innerHTML = `
    <button class="chat-trigger" id="chat-trigger" aria-label="Chat with our AI">
      <svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
    </button>
    <div class="chat-panel" id="chat-panel">
      <div class="chat-header">
        <img src="logo.png" alt="Maphake" class="chat-avatar" onerror="this.style.display='none'">
        <div class="chat-header-info">
          <div class="chat-header-name">Maphake AI</div>
          <div class="chat-header-status"><span class="chat-status-dot"></span>Online · Ask me anything</div>
        </div>
        <button class="chat-close" id="chat-close" aria-label="Close">✕</button>
      </div>
      <div class="chat-messages" id="chat-messages"></div>
      <div class="chat-quick-replies" id="chat-quick-replies">
        <button class="quick-reply" data-msg="What website packages do you offer?">Website packages</button>
        <button class="quick-reply" data-msg="What does a website cost?">Pricing</button>
        <button class="quick-reply" data-msg="Tell me about AI automation">AI automation</button>
        <button class="quick-reply" data-msg="How do I register a domain?">Domains</button>
      </div>
      <div class="chat-input-row">
        <textarea class="chat-input" id="chat-input" placeholder="Ask about our services..." rows="1" maxlength="400"></textarea>
        <button class="chat-send" id="chat-send" aria-label="Send">
          <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
    </div>`;
  document.body.appendChild(widget);

  const trigger    = document.getElementById('chat-trigger');
  const panel      = document.getElementById('chat-panel');
  const closeBtn   = document.getElementById('chat-close');
  const messages   = document.getElementById('chat-messages');
  const input      = document.getElementById('chat-input');
  const sendBtn    = document.getElementById('chat-send');
  const quickReplies = document.getElementById('chat-quick-replies');

  let panelOpen = false;

  function togglePanel() {
    panelOpen = !panelOpen;
    panel.classList.toggle('open', panelOpen);
    trigger.classList.toggle('open', panelOpen);
    if (panelOpen && history.length === 0) {
      setTimeout(() => addBotMessage("Hi! I'm the Maphake AI. I can tell you about our website packages, SEO, AI automation, domains and pricing. What would you like to know?"), 350);
    }
    if (panelOpen) input.focus();
  }

  trigger.addEventListener('click', togglePanel);
  closeBtn.addEventListener('click', () => { panelOpen = true; togglePanel(); });

  /* ---- QUICK REPLIES ---- */
  quickReplies.addEventListener('click', e => {
    const btn = e.target.closest('.quick-reply');
    if (!btn || isEnded) return;
    const msg = btn.dataset.msg;
    quickReplies.style.display = 'none';
    sendMessage(msg);
  });

  /* ---- INPUT ---- */
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 88) + 'px';
  });
  sendBtn.addEventListener('click', send);

  function send() {
    const text = input.value.trim();
    if (!text || isTyping || isEnded) return;
    input.value = ''; input.style.height = 'auto';
    quickReplies.style.display = 'none';
    sendMessage(text);
  }

  /* ---- ADD MESSAGES ---- */
  function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg user';
    msg.innerHTML = `<div class="chat-bubble">${escHtml(text)}</div>`;
    messages.appendChild(msg);
    scrollBottom();
  }

  function addBotMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = `<img src="logo.png" class="chat-msg-av bot-av" onerror="this.style.display='none'"><div class="chat-bubble">${escHtml(text)}</div>`;
    messages.appendChild(msg);
    scrollBottom();
  }

  function showTyping() {
    const t = document.createElement('div');
    t.className = 'chat-msg bot'; t.id = 'chat-typing';
    t.innerHTML = `<img src="logo.png" class="chat-msg-av bot-av" onerror="this.style.display='none'"><div class="chat-bubble chat-typing"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
    messages.appendChild(t);
    scrollBottom();
  }

  function removeTyping() {
    const t = document.getElementById('chat-typing');
    if (t) t.remove();
  }

  function scrollBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  function escHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
  }

  /* ---- END CONVERSATION ---- */
  function endConversation() {
    isEnded = true;
    panel.classList.add('chat-ended');
    const notice = document.createElement('div');
    notice.className = 'chat-end-notice';
    notice.textContent = 'Chat ended — WhatsApp us anytime: 066 451 2823';
    // Replace input row with notice
    const inputRow = panel.querySelector('.chat-input-row');
    if (inputRow) inputRow.replaceWith(notice);
  }

  /* ---- API CALL ---- */
  async function sendMessage(userText) {
    if (isTyping || isEnded) return;
    isTyping = true;
    sendBtn.disabled = true;

    addUserMessage(userText);
    history.push({ role: 'user', content: userText });

    showTyping();

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: MAX_TOKENS,
          system: SYSTEM,
          messages: history
        })
      });

      const data = await res.json();
      removeTyping();

      if (!res.ok) throw new Error(data.error?.message || 'API error');

      let reply = data.content?.[0]?.text || "I'm having trouble connecting. Please WhatsApp us on 066 451 2823.";

      const shouldEnd = reply.includes('CONVERSATION_COMPLETE');
      reply = reply.replace(/CONVERSATION_COMPLETE/g, '').trim();

      history.push({ role: 'assistant', content: reply });
      addBotMessage(reply);

      if (shouldEnd) setTimeout(endConversation, 1200);

    } catch (err) {
      removeTyping();
      const fallback = "I'm having a connection issue right now. Please WhatsApp Mpho directly on 066 451 2823 — he'll get back to you fast!";
      addBotMessage(fallback);
      history.push({ role: 'assistant', content: fallback });
    }

    isTyping = false;
    sendBtn.disabled = false;
    input.focus();
  }

})();

/* ============================================================
   EXTRA ANIMATIONS
   ============================================================ */

/* ---- MOUSE PARALLAX GLOW ON HERO ---- */
(function initHeroGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const glow = document.createElement('div');
  glow.className = 'hero-mouse-glow';
  hero.appendChild(glow);

  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - r.left) + 'px';
    glow.style.top  = (e.clientY - r.top)  + 'px';
  });
})();

/* ---- MAGNETIC BUTTONS ---- */
(function initMagnetic() {
  document.querySelectorAll('.btn-primary, .nav-cta, .chat-trigger').forEach(btn => {
    btn.classList.add('magnetic');
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.22;
      const y = (e.clientY - r.top  - r.height / 2) * 0.22;
      btn.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
})();

/* ---- SHIMMER ON SERVICE & PACKAGE CARDS ---- */
(function initShimmer() {
  document.querySelectorAll('.svc-card, .auto-card, .tld-card').forEach(c => c.classList.add('shimmer-hover'));
})();

/* ---- COUNT-UP ANIMATE STAT NUMBERS ---- */
(function enhanceStats() {
  document.querySelectorAll('.stat-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.background = 'rgba(201,149,26,.04)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.background = '';
    });
  });
})();

/* Logo blend handled via CSS mix-blend-mode: screen */